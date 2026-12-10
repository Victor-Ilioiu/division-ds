import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { pathToFileURL } from 'node:url'
import {
  componentMarkdown,
  componentsBundle,
  designFile,
  extractRules,
  helpersPage,
  guidelinesFile,
  llmsIndex,
  manifestEntry,
  rulesByTopic,
  rulesManifest,
  searchIndex,
  skillFiles,
  systemRules,
  tokensBundle,
} from './lib/agent-docs.mjs'
import { loadFocusable, loadRetired, loadSystemChecks, publishedAddresses, repoFileExists, ruleFindings } from './check-rules.mjs'
import { systemRuleList, withSystemChecks } from './lib/rules.mjs'
import { COUNTED_FILES, componentIndexPage, countFindings, indexFindings } from './lib/component-index.mjs'
import { componentFolders, createProgram, exportsOfFolder, publicExports, REPO_ROOT, TIERS } from './lib/component-props.mjs'
import { extractExamples } from './lib/doc-examples.mjs'
import { exportedApi } from './lib/exported-api.mjs'

// Writes everything an agent reads, from the same sources the docs site renders:
//
//   <Name>.meta.ts      -> when to use (situations and look-alikes), props, variants and states
//                          (meanings from src/components/docs/traits.ts), keyboard, rules (with
//                          levels and addresses), requirements
//   <Name>Docs.tsx      -> the examples, as the source that is compiled and shown
//   the tier barrels    -> the import line
//   system-rule-checks.ts -> how each AGENTS.md rule is checked: manifest/rules.json, and every
//                          component page that references the rule
//   AGENTS.md (Rules)   -> llms-guidelines.txt, manifest/rules.json, and the skill split by its
//                          topic markers: skills/division-ds/SKILL.md (core), topics/*.md,
//                          commands/*.md
//   manifest/tokens.json (from `npm run tokens`) -> llms-tokens.txt
//   src/components/docs/not-in-system.ts -> "Not in this system" in the component index
//                          (public/docs/components/README.md), llms.txt and the manifest
//
// Two gates stop the build before anything is written: a name (component, export, alias, missing
// thing) that points at two things, and a hand-typed count of components (README, AGENTS.md, the
// site) that disagrees with the manifest (scripts/lib/component-index.mjs).
//
// The outputs are committed, so an agent working in the repository has them without a build, and
// src/components/docs/agent-docs.test.ts fails when one is stale. `--check` does the same from
// the command line.

const posix = path => path.split('\\').join('/')

/** The skill folder. Everything in it is generated, so a file there that the generator no longer
 *  writes (a topic that was renamed) is an orphan and is removed, like a removed component's page. */
const SKILL_DIR = 'skills/division-ds'

/** Every output as `{ [repo-relative path]: text }`. Nothing is written here. */
export async function buildAgentDocs(root = REPO_ROOT) {
  const barrels = Object.fromEntries(TIERS.map(tier => [tier, publicExports(root, tier)]))
  const agentsMd = readFileSync(join(root, 'AGENTS.md'), 'utf8')
  const blocks = systemRules(agentsMd)
  // Each system rule with its checks, so a component's reference to one carries them too.
  const systemChecks = await loadSystemChecks(root)
  const system = new Map(withSystemChecks(systemRuleList(blocks), systemChecks).map(rule => [rule.id, rule]))
  const retired = loadRetired(root)
  const metas = []
  const entries = []
  // The type checker, once, to tell which components take only props declared here (closed).
  const program = createProgram(root)
  // Shared trait meanings, resolved into each component's traits so every output prints them whole.
  const { resolveTraits } = await import(pathToFileURL(join(root, 'src/components/docs/traits.ts')).href)
  for (const folder of componentFolders(root)) {
    const { meta } = await import(pathToFileURL(folder.metaFile).href)
    metas.push(meta)
    const docsFile = readdirSync(folder.dir).find(file => file.endsWith('Docs.tsx'))
    const examples = extractExamples(readFileSync(join(folder.dir, docsFile), 'utf8'), docsFile).map(
      ({ caption, source }) => ({ caption, source })
    )
    // One import line per file the barrel re-exports from, values only: types are not needed to
    // use a component, and `import { type X }` in an example nobody asked for is noise.
    const barrel = readFileSync(join(root, 'src/components', folder.tier, 'index.ts'), 'utf8')
    const imports = barrels[folder.tier][folder.slug].from
      .map(from => {
        // No match: a component kept out of the barrel on purpose (OUTSIDE_BARREL).
        const block = barrel.match(new RegExp(`export \\{([^}]*)\\} from '${from.replace(/[.]/g, '\\.')}'`))?.[1]
        const names = block === undefined
          ? barrels[folder.tier][folder.slug].values
          : block
              .split(',')
              .map(name => name.trim())
              .filter(name => name && !name.startsWith('type '))
        return { names, from: `src/components/${folder.tier}/${from.slice(2)}` }
      })
      .filter(line => line.names.length > 0)
    // The types and helpers the barrel exports beside the components. `<Name>Props` types are
    // left out: the props table already is that type, checked against it.
    const publicNames = [...barrels[folder.tier][folder.slug].values, ...barrels[folder.tier][folder.slug].types]
    const api = barrels[folder.tier][folder.slug].from.flatMap(from => {
      const file = join(root, 'src/components', folder.tier, `${from.slice(2)}.tsx`)
      return exportedApi(readFileSync(file, 'utf8'), file, publicNames.filter(name => !name.endsWith('Props'))).map(
        entry => ({ ...entry, from: `src/components/${folder.tier}/${from.slice(2)}` })
      )
    })
    // Closed: every prop the component's type accepts is declared in this repository, so the
    // checker can call any other prop unknown. Radix and native props are not declared here.
    const props = exportsOfFolder(program, root, folder.sourceFiles).components[meta.name]
    const closed = !!props && props.all.every(prop => props.own.includes(prop) || ['key', 'ref', 'children'].includes(prop))
    // The components FormField names (`X.namedByFormField = true` in their source): outside a
    // FormField they need a label of their own, and the checker says so when one is missing.
    const namedByFormField = folder.sourceFiles
      .flatMap(file => [...readFileSync(file, 'utf8').matchAll(/^(\w+)\.namedByFormField = true$/gm)].map(match => match[1]))
      .sort()
    entries.push({
      ...manifestEntry(meta, {
        imports,
        api,
        examples,
        traits: resolveTraits(meta),
        source: posix(relative(root, join(folder.dir, `${meta.name}.tsx`))),
        system,
      }),
      closed,
      ...(namedByFormField.length ? { namedByFormField } : {}),
    })
  }

  // The rules gate (scripts/check-rules.mjs) before anything is written: a rule without a level, a
  // duplicate id, a second sentence or a removed address that was never retired stops the build,
  // and so does a combination that names a trait or value the component does not have, or a keyboard
  // row that only restates its key. A check whose file is gone (a renamed gate or test) stops it too.
  const findings = ruleFindings({
    agentsMd,
    metas,
    retired,
    published: publishedAddresses(root),
    systemChecks,
    exists: repoFileExists(root),
    focusable: loadFocusable(root),
  })
  if (findings.length) throw new Error(`Rules, combinations, when to use and keyboard: ${findings.length} finding(s). Run node scripts/check-rules.mjs.\n  ${findings.join('\n  ')}`)

  // The component index: every name points at one thing, and every count says the same number.
  const { NOT_IN_SYSTEM: absent } = await import(pathToFileURL(join(root, 'src/components/docs/not-in-system.ts')).href)
  const names = indexFindings(entries, absent, new Set(system.keys()))
  if (names.length) throw new Error(`Component names: ${names.length} finding(s).\n  ${names.join('\n  ')}`)
  const counted = Object.fromEntries(
    COUNTED_FILES.filter(({ path }) => existsSync(join(root, path))).map(({ path }) => [path, readFileSync(join(root, path), 'utf8')])
  )
  const counts = countFindings(counted, entries.length)
  if (counts.length) throw new Error(`Component counts: ${counts.length} finding(s).\n  ${counts.join('\n  ')}`)

  const rules = extractRules(agentsMd)
  const tokens = JSON.parse(readFileSync(join(root, 'public/manifest/tokens.json'), 'utf8'))

  const helpers = readdirSync(join(root, 'src/lib'))
    .filter(file => /\.tsx?$/.test(file) && !file.includes('.test.'))
    .sort()
    .map(file => ({
      from: `src/lib/${file.replace(/\.tsx?$/, '')}`,
      api: exportedApi(readFileSync(join(root, 'src/lib', file), 'utf8'), file),
    }))

  // The three font stacks, read from the theme rather than copied, so DESIGN.md follows a change.
  const fonts = [...readFileSync(join(root, 'src/styles/tailwind.css'), 'utf8').matchAll(/--font-([a-z]+):\s*([^;]+);/g)].map(
    ([, name, stack]) => ({ name, stack: stack.trim() })
  )

  const files = {
    'public/llms.txt': llmsIndex(entries, { blocks, absent }),
    'public/docs/components/README.md': componentIndexPage(entries, absent),
    'public/DESIGN.md': designFile(entries, tokens, { fonts, blocks }),
    'public/docs/helpers.md': helpersPage(helpers),
    'public/llms-components.txt': componentsBundle(entries),
    'public/llms-tokens.txt': tokensBundle(tokens),
    'public/search-index.json': searchIndex(entries, tokens),
    'public/llms-guidelines.txt': guidelinesFile(rules),
    'public/manifest/rules.json': rulesManifest(blocks, retired, systemChecks),
    'public/manifest/components.json':
      JSON.stringify({ generatedBy: 'scripts/build-agent-docs.mjs', components: entries, notInSystem: absent }, null, 2) + '\n',
  }
  for (const [path, text] of Object.entries(skillFiles(rulesByTopic(agentsMd), entries.length))) {
    files[`${SKILL_DIR}/${path}`] = text
  }
  const slugs = new Map(entries.map(entry => [entry.name, entry.slug]))
  for (const entry of entries) files[`public/docs/components/${entry.slug}.md`] = componentMarkdown(entry, { slugs, count: entries.length })
  return files
}

/** Every file under `dir`, recursively, as repo-relative posix paths. */
function filesUnder(root, dir) {
  const abs = join(root, dir)
  if (!existsSync(abs)) return []
  return readdirSync(abs, { withFileTypes: true }).flatMap(item =>
    item.isDirectory() ? filesUnder(root, `${dir}/${item.name}`) : [`${dir}/${item.name}`]
  )
}

/** The outputs that differ from what is on disk, plus pages left behind by a removed component. */
export function staleFiles(files, root = REPO_ROOT) {
  const stale = Object.entries(files)
    .filter(([path, text]) => !existsSync(join(root, path)) || readFileSync(join(root, path), 'utf8') !== text)
    .map(([path]) => path)
  // Two folders the generator owns whole: the component pages (public/docs/ itself also holds
  // helpers.md, which is in `files`) and the skill, with its topics/ and commands/.
  const orphans = ['public/docs/components', SKILL_DIR]
    .flatMap(dir => filesUnder(root, dir))
    .filter(path => !(path in files))
  return [...stale, ...orphans]
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const files = await buildAgentDocs()
  const stale = staleFiles(files)
  if (process.argv.includes('--check')) {
    if (stale.length > 0) {
      console.error(`Agent docs are stale: ${stale.length} file(s).\n  ${stale.join('\n  ')}\nRun: npm run agent-docs`)
      process.exit(1)
    }
    console.log(`Agent docs are current: ${Object.keys(files).length} files.`)
  } else {
    for (const path of stale) {
      const target = join(REPO_ROOT, path)
      if (path in files) {
        mkdirSync(dirname(target), { recursive: true })
        writeFileSync(target, files[path])
      } else rmSync(target)
    }
    const bytes = Object.values(files).reduce((sum, text) => sum + Buffer.byteLength(text), 0)
    console.log(`Agent docs: ${Object.keys(files).length} files, ${Math.round(bytes / 1024)} kB, ${stale.length} written.`)
  }
}
