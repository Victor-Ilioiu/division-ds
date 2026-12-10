import { existsSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { componentFolders, REPO_ROOT } from './lib/component-props.mjs'
import { systemRules } from './lib/agent-docs.mjs'
import { checkProblems, retiredProblems, ruleProblems, SYSTEM, systemRuleList, withSystemChecks } from './lib/rules.mjs'
import { comboProblems } from './lib/combos.mjs'
import { focusableBySlug, keyboardProblems } from './lib/keyboard.mjs'
import { whenToUseProblems } from './lib/when-to-use.mjs'

// The rules gate. Every rule, in AGENTS.md and in every <Name>.meta.ts, has a level from the list
// (must, should, may, should-not, must-not), an id of lowercase words joined by dashes that is
// unique where it lives, a place in level order, and a statement of one sentence with no RFC 2119
// word in capitals. A component's reference to a system rule names a rule that exists, at its
// level. Every combination (`combos`) names traits and values the component has, with a level, a
// note and its code (scripts/lib/combos.mjs). Every component says when to use it, with at least
// one should and one should-not situation, and its look-alikes name each other, each with the
// condition that picks it (scripts/lib/when-to-use.mjs). Every `keyboard` lists one key per row with
// a result that says more than the key, or says `none` with a reason, which a component whose source
// renders something focusable cannot (scripts/lib/keyboard.mjs). Every rule's `checks` (DSDS 0.25) has a
// kind from the list, and a programmatic or discriminative check names a file in `href` that
// exists, so renaming a gate or a test breaks this gate instead of leaving pages that name it; the
// system rules' checks (src/components/docs/system-rule-checks.ts) name rules AGENTS.md has. A rule
// that still carries DSDS's removed `checkedBy` fails. And an address that was published and is gone is in
// src/components/docs/retired-rules.json, which also keeps every retired address from being given
// to a new rule. "Published" is what the
// committed outputs hold: public/manifest/components.json and public/manifest/rules.json.
//
//   node scripts/check-rules.mjs                   every rule
//   node scripts/check-rules.mjs path/to/X.meta.ts the system rules and those files only
//   node scripts/check-rules.mjs --unchecked       a report, not a gate: every must and must-not
//                                                  rule that no automated check holds (DSDS-14's
//                                                  list, narrowed to code), each a candidate gate
//
// The checks themselves are in scripts/lib/rules.mjs, which the generator also runs before it
// writes anything (`npm run agent-docs`), so a broken rule never reaches a page.

export const RETIRED_FILE = 'src/components/docs/retired-rules.json'
export const SYSTEM_CHECKS_FILE = 'src/components/docs/system-rule-checks.ts'

/** Whether a check's href names a file or folder in the repository. */
export const repoFileExists = (root = REPO_ROOT) => path => existsSync(join(root, path))

/** The system rules' checks, by rule id. */
export async function loadSystemChecks(root = REPO_ROOT) {
  return (await import(pathToFileURL(join(root, SYSTEM_CHECKS_FILE)).href)).systemRuleChecks
}

/** Every address the committed outputs hold: the "published" set the retired list answers to. */
export function publishedAddresses(root = REPO_ROOT) {
  const addresses = new Set()
  const components = join(root, 'public/manifest/components.json')
  if (existsSync(components)) {
    for (const component of JSON.parse(readFileSync(components, 'utf8')).components) {
      for (const rule of component.rules ?? []) if (!rule.sameAs) addresses.add(rule.address)
    }
  }
  const rules = join(root, 'public/manifest/rules.json')
  if (existsSync(rules)) for (const rule of JSON.parse(readFileSync(rules, 'utf8')).rules) addresses.add(rule.address)
  return addresses
}

/** Every finding, as `address: what is wrong`. `metas` is `[{ slug, rules }]`, every component's
 *  meta; `only` limits the component checks to those slugs (the retired check then skips, since
 *  it needs every rule to tell a removed one from one not loaded). `systemChecks` is
 *  system-rule-checks.ts's map; `exists(path)` looks up each check's href; `focusable` is
 *  loadFocusable's map of slug to the reason its source takes focus. */
export function ruleFindings({ agentsMd, metas, retired, published, only, systemChecks = {}, exists, focusable = {} }) {
  const blocks = systemRules(agentsMd)
  const list = systemRuleList(blocks)
  const findings = []
  const known = new Set(list.map(rule => rule.id))
  for (const [id, checks] of Object.entries(systemChecks)) {
    if (!known.has(id)) findings.push(`${SYSTEM}#${id}: ${SYSTEM_CHECKS_FILE} has checks for it, but AGENTS.md has no rule with this id`)
    else findings.push(...checkProblems(checks, { exists }).map(text => `${SYSTEM}#${id}: ${text} (${SYSTEM_CHECKS_FILE})`))
  }
  const system = new Map(withSystemChecks(list.filter(rule => known.has(rule.id)), Object.fromEntries(Object.entries(systemChecks).filter(([id]) => known.has(id)))).map(rule => [rule.id, rule]))
  const seen = new Set()
  for (const block of blocks) {
    findings.push(...ruleProblems(SYSTEM, block.rules).map(text => `${text} (AGENTS.md, ${block.title})`))
    for (const rule of block.rules) {
      if (seen.has(rule.id)) findings.push(`${rule.address}: the id is used twice in AGENTS.md`)
      seen.add(rule.id)
    }
  }
  const current = new Set([...system.values()].map(rule => rule.address))
  for (const meta of metas) {
    for (const rule of meta.rules ?? []) if (!('sameAs' in rule)) current.add(`${meta.slug}#${rule.id}`)
    if (only && !only.has(meta.slug)) continue
    findings.push(...ruleProblems(meta.slug, meta.rules, { system, exists }))
    // Combinations ride on the same gate: each name is a trait or value of the component (DSDS-09).
    findings.push(...comboProblems(meta.slug, meta.combos, meta.traits, meta.name))
    // So does the keyboard: a key per row, a result that says what happens, or none with a reason.
    findings.push(...keyboardProblems(meta, focusable[meta.slug] ?? null))
  }
  // When to use: reads every meta, since a look-alike has to name this one back.
  findings.push(...whenToUseProblems(metas, { only }))
  if (!only) findings.push(...retiredProblems({ current, published, retired }))
  return findings
}

export async function loadMetas(root = REPO_ROOT) {
  const metas = []
  for (const folder of componentFolders(root)) {
    const { meta } = await import(pathToFileURL(folder.metaFile).href)
    metas.push(meta)
  }
  return metas
}

/** Why each component's source takes keyboard focus, by slug (null when it does not), for the
 *  keyboard gate's "none, but the source renders <button>" finding. */
export const loadFocusable = (root = REPO_ROOT) =>
  focusableBySlug(
    componentFolders(root).map(folder => ({
      slug: folder.slug,
      source: folder.sourceFiles.map(file => readFileSync(file, 'utf8')).join('\n'),
    }))
  )

export const loadRetired = (root = REPO_ROOT) => JSON.parse(readFileSync(join(root, RETIRED_FILE), 'utf8')).retired

const AUTOMATED = new Set(['programmatic', 'discriminative'])
const HARD = new Set(['must', 'must-not'])

/** The must and must-not rules no automated check holds, as `{ address, level, statement, manual }`:
 *  the system rules first, then each component's own (a reference is its system rule's business).
 *  `manual` is whether a person checks it. DSDS-14 flags a hard rule with no checks at all; this
 *  goes one step further, since a rule only a person checks is the one a new gate would help. */
export function uncheckedHardRules({ agentsMd, metas, systemChecks = {} }) {
  const list = withSystemChecks(systemRuleList(systemRules(agentsMd)), systemChecks)
  const own = metas.flatMap(meta => (meta.rules ?? []).filter(rule => !('sameAs' in rule)).map(rule => ({ ...rule, address: `${meta.slug}#${rule.id}` })))
  return [...list, ...own]
    .filter(rule => HARD.has(rule.level) && !(rule.checks ?? []).some(check => AUTOMATED.has(check.kind)))
    .map(rule => ({ address: rule.address, level: rule.level, statement: rule.statement, manual: (rule.checks ?? []).some(check => check.kind === 'manual') }))
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href && process.argv.includes('--unchecked')) {
  const rules = uncheckedHardRules({
    agentsMd: readFileSync(join(REPO_ROOT, 'AGENTS.md'), 'utf8'),
    metas: await loadMetas(),
    systemChecks: await loadSystemChecks(),
  })
  for (const rule of rules) console.log(`- ${rule.level === 'must' ? 'MUST' : 'MUST NOT'} · ${rule.statement} (${rule.address})${rule.manual ? ' [a person checks it]' : ''}`)
  const manual = rules.filter(rule => rule.manual).length
  console.log(`\n${rules.length} must and must-not rule(s) with no automated check: ${manual} checked by a person, ${rules.length - manual} by nothing.`)
} else if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const files = process.argv.slice(2)
  const metas = await loadMetas()
  const only = files.length
    ? new Set(await Promise.all(files.map(async file => (await import(pathToFileURL(resolve(file)).href)).meta.slug)))
    : undefined
  const findings = ruleFindings({
    agentsMd: readFileSync(join(REPO_ROOT, 'AGENTS.md'), 'utf8'),
    metas,
    retired: loadRetired(),
    published: publishedAddresses(),
    only,
    systemChecks: await loadSystemChecks(),
    exists: repoFileExists(),
    focusable: loadFocusable(),
  })
  if (findings.length) {
    console.error(`Rules, combinations, when to use and keyboard: ${findings.length} finding(s).\n  ${findings.join('\n  ')}`)
    process.exit(1)
  }
  const count = metas.reduce((sum, meta) => sum + (only && !only.has(meta.slug) ? 0 : meta.rules.length), 0)
  console.log(`Rules are clean: ${count} component rule(s) in ${only ? only.size : metas.length} component(s), and AGENTS.md.`)
}
