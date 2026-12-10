// Rules with a level and an address: the shape both the system rules (AGENTS.md) and each
// component's rules (`rules` in <Name>.meta.ts) take. Pure functions, no Node APIs, so the docs
// site imports this too.
//
// The shape follows DSDS 0.25 (designsystemdocspec.org), a guideline item: `{ id, level,
// statement, example }`. `level` is lowercase data, from the RFC 2119 words; the strength is shown
// as a tag beside the sentence, never as capitals inside it (DSDS retired its "write MUST in
// capitals" rule, DSDS-12, in 0.22). Items are ordered must to must-not (DSDS-19). An address is
// `<entry>#<id>`: `button#one-primary-per-page`, or `division-ds#focus-ring` for a system rule,
// and it never changes. A rule that is removed has its address added to the retired list, so the
// address is never reused for a different rule.

/** The levels, strongest first. A list of rules is in this order. */
export const LEVELS = ['must', 'should', 'may', 'should-not', 'must-not']

/** The tag a level is shown as: `**MUST NOT** · Use ...`. */
export const TAG = { must: 'MUST', should: 'SHOULD', may: 'MAY', 'should-not': 'SHOULD NOT', 'must-not': 'MUST NOT' }

/** The entry id of the system's own rules, the ones in AGENTS.md. */
export const SYSTEM = 'division-ds'

/** DSDS's id format, without the dotted segments it allows: lowercase words joined by dashes. */
export const RULE_ID = /^[a-z0-9]+(-[a-z0-9]+)*$/
const MAX_ID = 48

/** One rule as a markdown bullet: `- **MUST** · Statement. (button#id)`. */
export const ruleLine = rule => `- **${TAG[rule.level]}** · ${rule.statement} (${rule.address})`

/** A rule on a component page: its bullet, then a nested `Checked by:` line when something checks
 *  it. The rule itself stays on one line, so a search for an address still finds the whole rule. */
export const ruleLines = rule => [ruleLine(rule), ...(rule.checks?.length ? [`  - ${checksLine(rule.checks)}`] : [])]

/** `## Rules` intro on a component page. */
export const RULES_INTRO =
  'Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.'

// How a rule is checked: DSDS 0.25's guideline item `checks` (see `RuleCheck` in
// src/components/docs/meta.ts). DSDS removed `checkedBy` in 0.25; a rule that still carries it fails.

/** The kinds of check, as DSDS 0.25 names them. */
export const CHECK_KINDS = ['programmatic', 'discriminative', 'generative', 'manual']
/** What a check's `href` is. Left out for the type checker. */
export const CHECK_ROLES = ['test', 'lint-rule', 'classifier', 'agent-test']
const CHECK_KEYS = ['kind', 'href', 'to', 'role', 'note']
/** DSDS's `to`: an entry or an item in the project (`button`, `division-ds#focus-ring`). */
const CHECK_TO = /^[A-Za-z0-9_$]+(-[A-Za-z0-9_$]+)*([./][A-Za-z0-9_$]+(-[A-Za-z0-9_$]+)*)*(#[A-Za-z0-9_$]+(-[A-Za-z0-9_$]+)*(\.[A-Za-z0-9_$]+(-[A-Za-z0-9_$]+)*)*)?$/
const HTTP_URL = /^https?:\/\//

const ROLE_WORD = { test: 'test', 'lint-rule': 'lint rule', classifier: 'classifier', 'agent-test': 'agent test' }

/** One check in words: `test \`src/.../Button.test.tsx\` (what it catches)`. */
export function checkPhrase(check) {
  const file = check.href ? `\`${check.href}\`` : ''
  const note = check.note ? ` (${check.note.replace(/\.$/, '')})` : ''
  if (check.kind === 'manual') return `a person${file ? `, with ${file}` : ''}${check.to ? ` from ${check.to}` : ''}${note}`
  if (check.kind === 'generative') return `a model${file ? `, with ${file}` : ''}${note}`
  const what = check.role ? `${ROLE_WORD[check.role]} ${file}` : check.kind === 'discriminative' ? `classifier ${file}` : `the type checker, on ${file}`
  return `${what}${note}`
}

/** `Checked by: test \`...\`; a person, with \`...\` (...).`: the line under a rule. */
export const checksLine = checks => `Checked by: ${checks.map(checkPhrase).join('; then ')}.`

/** What is wrong with a rule's `checks`, as messages. `exists(path)` says whether a repository
 *  file exists; without it, hrefs are not looked up (the docs site runs this with no file system). */
export function checkProblems(checks, { exists } = {}) {
  if (checks === undefined) return []
  if (!Array.isArray(checks) || checks.length === 0) return ['checks is a list of at least one check; leave it out when nothing checks the rule']
  const problems = []
  checks.forEach((check, index) => {
    const at = `checks[${index}]`
    if (!check || typeof check !== 'object') return problems.push(`${at} is not a check`)
    const extra = Object.keys(check).filter(key => !CHECK_KEYS.includes(key))
    if (extra.length) problems.push(`${at} has only ${CHECK_KEYS.join(', ')}, not ${extra.join(', ')}`)
    if (!CHECK_KINDS.includes(check.kind)) problems.push(`${at}: kind "${check.kind}" is not one of ${CHECK_KINDS.join(', ')}`)
    if (check.role !== undefined && !CHECK_ROLES.includes(check.role)) problems.push(`${at}: role "${check.role}" is not one of ${CHECK_ROLES.join(', ')}`)
    for (const key of ['href', 'to', 'note']) {
      if (check[key] !== undefined && (typeof check[key] !== 'string' || !check[key].trim())) problems.push(`${at}: ${key} is empty`)
    }
    const automated = check.kind === 'programmatic' || check.kind === 'discriminative'
    if (automated && !check.href) problems.push(`${at}: a ${check.kind} check names the file that runs it in href (DSDS-03)`)
    if (check.kind === 'manual' && !check.note) problems.push(`${at}: a manual check says in note which cases the person looks at`)
    if (typeof check.href === 'string' && check.href.trim()) {
      if (HTTP_URL.test(check.href)) {
        if (automated) problems.push(`${at}: a ${check.kind} check's href is a file in this repository, not a URL`)
      } else if (/^(\.{0,2}\/|[a-zA-Z]:)/.test(check.href)) {
        problems.push(`${at}: href "${check.href}" is written from the repository root, without ./ or /`)
      } else if (exists && !exists(check.href)) {
        problems.push(`${at}: href "${check.href}" does not exist; a check names a file that runs it`)
      }
    }
    if (typeof check.to === 'string' && !CHECK_TO.test(check.to)) problems.push(`${at}: to "${check.to}" is not an entry or an address in this system`)
  })
  return problems
}

/** The system rules with their checks (src/components/docs/system-rule-checks.ts) attached.
 *  Throws on a check keyed to a rule AGENTS.md does not have, so a renamed rule cannot leave its
 *  checks behind. */
export function withSystemChecks(list, checksById = {}) {
  const ids = new Set(list.map(rule => rule.id))
  const unknown = Object.keys(checksById).filter(id => !ids.has(id))
  if (unknown.length) throw new Error(`system-rule-checks.ts: no rule in AGENTS.md with the id ${unknown.join(', ')}.`)
  return list.map(rule => (checksById[rule.id] ? { ...rule, checks: checksById[rule.id] } : rule))
}

/** The rules section of AGENTS.md, between `<!-- rules:start -->` and `<!-- rules:end -->`, as
 *  written (topic markers included). */
export function rulesSection(agentsMd) {
  const match = agentsMd.replace(/\r\n/g, '\n').match(/<!-- rules:start -->\n([\s\S]*?)\n<!-- rules:end -->/)
  if (!match) throw new Error('AGENTS.md has no <!-- rules:start --> ... <!-- rules:end --> section.')
  return match[1].trim()
}

const LEVEL_OF_TAG = Object.fromEntries(Object.entries(TAG).map(([level, tag]) => [tag, level]))
const TOPIC_MARKER = /^<!-- topic: ([a-z-]+) -->$/
const RULE_BULLET = /^- \*\*([A-Z ]+)\*\* · (.+) \(([a-z0-9-]+)#([^)\s]+)\)$/

/**
 * The rules section of AGENTS.md (between its markers, topic markers included) as blocks:
 * `[{ topic, title, context, rules: [{ id, level, statement, address }] }]`. A block is a bold
 * title, an optional sentence or two of context, then one bullet per rule; a bullet continues on
 * lines indented by two spaces. Throws on a bullet it cannot read, so a rule never goes missing
 * from the data while still showing in the file.
 */
export function parseSystemRules(block) {
  const blocks = []
  let topic = null
  for (const chunk of block.replace(/\r\n/g, '\n').split(/\n\s*\n/)) {
    const text = chunk.trim()
    const marker = text.match(TOPIC_MARKER)
    if (marker) {
      topic = marker[1]
      continue
    }
    if (!text.startsWith('**')) continue
    const lines = text.split('\n')
    const head = []
    const bullets = []
    for (const line of lines) {
      if (line.startsWith('- ')) bullets.push(line)
      else if (bullets.length && line.startsWith('  ')) bullets[bullets.length - 1] += ` ${line.trim()}`
      else if (bullets.length) throw new Error(`AGENTS.md: a line after the rules of a block that is not a rule: "${line.slice(0, 60)}"`)
      else head.push(line.trim())
    }
    const heading = head.join(' ')
    const title = heading.match(/^\*\*([^*]+?)\.?\*\*/)?.[1]
    if (!title) throw new Error(`AGENTS.md: a rules block without a bold title: "${heading.slice(0, 60)}"`)
    const rules = bullets.map(bullet => {
      const match = bullet.match(RULE_BULLET)
      if (!match) throw new Error(`AGENTS.md (${title}): a rule bullet is not "- **LEVEL** · Statement. (division-ds#id)": "${bullet.slice(0, 80)}"`)
      const [, tag, statement, entry, id] = match
      const level = LEVEL_OF_TAG[tag]
      if (!level) throw new Error(`AGENTS.md (${title}): "${tag}" is not a level. Use one of ${Object.values(TAG).join(', ')}.`)
      if (entry !== SYSTEM) throw new Error(`AGENTS.md (${title}): a system rule's address starts ${SYSTEM}#, not ${entry}#.`)
      return { id, level, statement, address: `${SYSTEM}#${id}` }
    })
    blocks.push({ topic, title, context: heading.replace(/^\*\*[^*]+\*\*\s*/, ''), rules })
  }
  return blocks
}

/** Every system rule, flat, with its block's topic and title. */
export const systemRuleList = blocks => blocks.flatMap(block => block.rules.map(rule => ({ ...rule, topic: block.topic, title: block.title })))

/** The statement with code spans and quoted words taken out, so a dot in `src/lib/money.ts` or
 *  a "!" in quotes is not read as the end of a sentence. */
const plain = statement =>
  statement
    .replace(/`[^`]*`/g, 'CODE')
    .replace(/"[^"]*"/g, 'QUOTE')
    .replace(/“[^”]*”/g, 'QUOTE')
    .replace(/‘[^’]*’/g, 'QUOTE')

/** The RFC 2119 words in capitals. The level says how strong a rule is; capitals in the sentence
 *  would say it twice, and differently (DSDS-12, retired). */
const RFC_CAPITALS = /\b(MUST|SHOULD|SHALL|MAY|REQUIRED|RECOMMENDED|OPTIONAL)\b/

/** A negative opening: the tag already says "not", so the sentence names the thing itself
 *  (`**MUST NOT** · Put text.primary on a fill.`), and a positive rule never opens with one. */
const NEGATIVE_OPENING = /^(Don't|Don’t|Do not|Never|No|Avoid|Not)\b/

/** What is wrong with one statement, as messages; none when it is fine. */
export function statementProblems(statement, level) {
  const problems = []
  if (typeof statement !== 'string' || !statement.trim()) return ['the statement is empty']
  if (/\n/.test(statement)) problems.push('the statement spans lines; write it as one sentence')
  const text = plain(statement.trim())
  if (!/^[A-Z`"“‘']/.test(statement)) problems.push('the statement starts with a capital letter or a code span')
  if (!/[.]$/.test(text)) problems.push('the statement ends with a full stop')
  // A full stop, ? or ! followed by a space and a capital, a digit or code: a second sentence.
  if (/[.!?]['")\]]*\s+[A-Z0-9(]/.test(text)) problems.push('the statement is more than one sentence; keep one rule per statement, and put the reason after a comma ("..., so ...")')
  const capital = text.match(RFC_CAPITALS)
  if (capital) problems.push(`"${capital[1]}" in capitals: the level says how strong the rule is, so write the sentence in ordinary case`)
  const negative = statement.match(NEGATIVE_OPENING)
  if (negative && (level === 'should-not' || level === 'must-not')) {
    problems.push(`a ${level} statement opens with "${negative[1]}": the tag already says not, so name the thing itself ("${TAG[level]} · Use ...")`)
  }
  if (negative && !(level === 'should-not' || level === 'must-not')) {
    problems.push(`a ${level} statement opens with "${negative[1]}": a rule against something is should-not or must-not`)
  }
  return problems
}

/** An example's problems: it reflects the level (DSDS: a must-not item's example shows what not
 *  to do), and has only `wrong` and `right`. */
function exampleProblems(rule) {
  if (rule.example === undefined) return []
  const problems = []
  const { wrong, right, ...rest } = rule.example ?? {}
  if (Object.keys(rest).length) problems.push(`an example has only wrong and right, not ${Object.keys(rest).join(', ')}`)
  const negative = rule.level === 'should-not' || rule.level === 'must-not'
  if (negative && !wrong) problems.push(`a ${rule.level} rule's example shows the wrong code (example.wrong), on purpose`)
  if (!negative && !right) problems.push(`a ${rule.level} rule's example shows the right code (example.right)`)
  for (const [name, value] of Object.entries({ wrong, right })) {
    if (value !== undefined && (typeof value !== 'string' || !value.trim())) problems.push(`example.${name} is empty`)
  }
  return problems
}

/** Every rule's problems for one entry (a component slug, or `division-ds`): levels, ids,
 *  order, statements, examples, checks, and references to system rules. `rules` are as written (a
 *  component's are `{ id, level, statement, example?, checks? }` or `{ sameAs, level, checks? }`).
 *  `exists(path)` looks up each check's href (see `checkProblems`). */
export function ruleProblems(entry, rules, { system = new Map(), exists } = {}) {
  const problems = []
  const say = (rule, text) => problems.push(`${entry}#${rule.id ?? rule.sameAs ?? '?'}: ${text}`)
  if (!Array.isArray(rules) || rules.length === 0) return [`${entry}: has no rules`]
  const seen = new Set()
  let last = 0
  for (const rule of rules) {
    if (!LEVELS.includes(rule.level)) say(rule, `level "${rule.level}" is not one of ${LEVELS.join(', ')}`)
    const rank = LEVELS.indexOf(rule.level)
    if (rank !== -1) {
      if (rank < last) say(rule, `out of order: ${rule.level} after ${LEVELS[last]}; rules go ${LEVELS.join(', ')}`)
      last = Math.max(last, rank)
    }
    if ('sameAs' in rule) {
      const target = system.get(rule.sameAs)
      if (!target) say(rule, `sameAs "${rule.sameAs}" is not a rule in AGENTS.md (write the id without ${SYSTEM}#)`)
      else if (target.level !== rule.level) say(rule, `level is ${rule.level} but ${target.address} is ${target.level}; a reference keeps the rule's level`)
      if (seen.has(`=${rule.sameAs}`)) say(rule, 'is referenced twice')
      seen.add(`=${rule.sameAs}`)
      const extra = Object.keys(rule).filter(key => !['sameAs', 'level', 'example', 'checks'].includes(key))
      if (extra.length) say(rule, `a reference to a system rule has only sameAs, level, example and checks, not ${extra.join(', ')}`)
      exampleProblems(rule).forEach(text => say(rule, text))
      checkProblems(rule.checks, { exists }).forEach(text => say(rule, text))
      continue
    }
    if ('checkedBy' in rule) say(rule, 'checkedBy was removed in DSDS 0.25: write checks, a list of { kind, href, role, note }')
    // `address` is what parseSystemRules adds to an AGENTS.md rule; a meta never writes it.
    const extra = Object.keys(rule).filter(key => !['id', 'level', 'statement', 'example', 'checks', 'checkedBy', 'address'].includes(key))
    if (extra.length) say(rule, `a rule has only id, level, statement, example and checks, not ${extra.join(', ')}`)
    checkProblems(rule.checks, { exists }).forEach(text => say(rule, text))
    if (typeof rule.id !== 'string' || !RULE_ID.test(rule.id)) say(rule, 'the id is not lowercase words joined by dashes')
    else if (rule.id.length > MAX_ID) say(rule, `the id is longer than ${MAX_ID} characters`)
    if (seen.has(rule.id)) say(rule, 'the id is used twice')
    seen.add(rule.id)
    for (const problem of statementProblems(rule.statement, rule.level)) say(rule, problem)
    exampleProblems(rule).forEach(text => say(rule, text))
  }
  return problems
}

/** Retired addresses: a rule that is gone keeps its address out of use. `published` is every
 *  address the committed outputs held before this build; `current` every address now. */
export function retiredProblems({ current, published, retired }) {
  const problems = []
  const retiredSet = new Set()
  for (const item of retired) {
    if (!/^[a-z0-9-]+#[a-z0-9-]+$/.test(item.address ?? '')) problems.push(`retired-rules.json: "${item.address}" is not an address (entry#id)`)
    if (!item.retired || !item.reason) problems.push(`retired-rules.json: ${item.address} needs the date it was retired and a reason`)
    if (retiredSet.has(item.address)) problems.push(`retired-rules.json: ${item.address} is listed twice`)
    retiredSet.add(item.address)
  }
  for (const address of current) {
    if (retiredSet.has(address)) problems.push(`${address}: this address was retired and is never reused; give the rule a new id`)
  }
  for (const address of published) {
    if (!current.has(address) && !retiredSet.has(address)) {
      problems.push(`${address}: this rule is gone. Put it back, or add it to src/components/docs/retired-rules.json with the date and the reason, so its address is never reused`)
    }
  }
  return problems
}

/** A component's rules as the manifest and the page carry them: references resolved to the
 *  system rule's statement, every rule with its address and its checks (a reference carries the
 *  system rule's checks, then its own). `system` is the system rules by id, with their checks
 *  (`withSystemChecks`). */
export function resolveRules(slug, rules, system) {
  return rules.map(rule => {
    if ('sameAs' in rule) {
      const target = system.get(rule.sameAs)
      if (!target) throw new Error(`${slug}: sameAs "${rule.sameAs}" is not a rule in AGENTS.md.`)
      const checks = [...(target.checks ?? []), ...(rule.checks ?? [])]
      return {
        id: target.id,
        level: target.level,
        statement: target.statement,
        address: target.address,
        sameAs: target.address,
        ...(rule.example ? { example: rule.example } : {}),
        ...(checks.length ? { checks } : {}),
      }
    }
    return {
      id: rule.id,
      level: rule.level,
      statement: rule.statement,
      address: `${slug}#${rule.id}`,
      ...(rule.example ? { example: rule.example } : {}),
      ...(rule.checks ? { checks: rule.checks } : {}),
    }
  })
}
