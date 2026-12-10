import { beforeAll, describe, expect, it } from 'vitest'
import { lint } from '@google/design.md/linter'
import { buildAgentDocs, staleFiles } from '../../../scripts/build-agent-docs.mjs'
import { COMPONENT_RECIPES, MOTION_ROLES, TYPE_ROLES } from '../../../scripts/lib/agent-docs.mjs'
import { sourceFiles } from '../../../scripts/lib/read-source-files.mjs'

/**
 * The files an agent reads (`public/llms*.txt`, `public/docs/components/*.md`, the manifests, the
 * skill) are generated and committed, so they are there without a build. Committed generated
 * files go stale the moment someone forgets the command, so this regenerates them in memory and
 * compares with the disk.
 */
/** A component's own page; the folder also holds the index, README.md. */
const isComponentPage = (path: string) => path.startsWith('public/docs/components/') && !path.endsWith('/README.md')

describe('the generated agent docs', () => {
  let files: Record<string, string>

  beforeAll(async () => {
    files = await buildAgentDocs()
  })

  it('are current (run `npm run agent-docs` if this fails)', () => {
    expect(staleFiles(files)).toEqual([])
  })

  it('link only to files that are generated', () => {
    const index = files['public/llms.txt']
    // Relative links, so the index works at a site root and under the portfolio's sub-path alike.
    const links = [...index.matchAll(/\]\(([^)#]+)(?:#[^)]*)?\)/g)].map(match => `public/${match[1]}`)
    expect(links.filter(link => link.startsWith('public//') || link.includes('://'))).toEqual([])
    expect(links.length).toBeGreaterThan(47)
    // tokens.json is written by `npm run tokens`, one step earlier, not by this generator.
    expect(links.filter(link => !(link in files) && link !== 'public/manifest/tokens.json')).toEqual([])
  })

  it('give every component a page with an import line, props and at least one example', () => {
    const pages = Object.entries(files).filter(([path]) => isComponentPage(path))
    expect(pages).toHaveLength(88)
    for (const [path, text] of pages) {
      expect(text, path).toMatch(/## Import\n\n```tsx\nimport \{ \w/)
      expect(text, path).toContain('## Props')
      expect(text, path).toMatch(/## Examples\n[\s\S]*```tsx/)
    }
  })

  // ARC MR-02: the allowed values of a variant are text next to the word the team uses for them,
  // each with what it means. The values themselves are held against the TypeScript unions in
  // meta.test.ts; this checks they reach the page and the manifest.
  it('write variants as a value, meaning and use-when table, and states as a list', () => {
    const manifest = JSON.parse(files['public/manifest/components.json']).components as {
      slug: string
      traits: { id: string; traitType: string; kind: string; values?: { id: string; description: string }[] }[]
    }[]
    for (const entry of manifest) {
      const page = files[`public/docs/components/${entry.slug}.md`]
      const variants = entry.traits.filter(trait => trait.traitType === 'variant')
      const states = entry.traits.filter(trait => trait.traitType === 'state')
      expect(page.includes('## Variants'), entry.slug).toBe(variants.length > 0)
      expect(page.includes('## States'), entry.slug).toBe(states.length > 0)
      for (const trait of variants.filter(trait => trait.kind === 'enum')) {
        const table = page.split(`### \`${trait.id}\``)[1]
        expect(table, `${entry.slug} ${trait.id}`).toMatch(/^[^#]*\| Value \| Meaning \| Use when \|/)
        for (const value of trait.values!) expect(table, `${entry.slug} ${trait.id}.${value.id}`).toContain(`| \`${value.id}\``)
      }
    }
    const badge = files['public/docs/components/badge.md']
    expect(badge).toContain('| `neutral` (default) | Inactive, or plain information with no status')
    expect(files['public/docs/components/approval-request.md']).toMatch(/## States\n[\s\S]*- `state`: [\s\S]*  - `pending`: /)
  })

  it('split the skill into a short core, a file per topic and a file per command', () => {
    const skill = Object.keys(files)
      .filter(path => path.startsWith('skills/division-ds/'))
      .map(path => path.slice('skills/division-ds/'.length))
      .sort()
    expect(skill).toEqual([
      'SKILL.md',
      'commands/add.md',
      'commands/build.md',
      'commands/fix.md',
      'commands/review.md',
      'topics/ai.md',
      'topics/colour.md',
      'topics/feedback.md',
      'topics/forms.md',
      'topics/layout.md',
      'topics/motion.md',
      'topics/overlays.md',
    ])
    // The core is the one file always loaded. It held every rule (6.4 kB) before the split.
    // 7.5 kB from 2026-12-09: each core rule is its own bullet with a level tag and an address
    // (`**MUST** · ... (division-ds#focus-ring)`), about 50 characters a rule.
    // 7.8 kB from 2026-12-09: a row for the component index (whether a component exists) and the
    // pointer from "What the system does not have" to its complete list.
    expect(files['skills/division-ds/SKILL.md'].length).toBeLessThan(7_800)
  })

  it('give every index line a best for and a not for', () => {
    const lines = files['public/llms.txt'].split('\n').filter(line => line.startsWith('- [') && line.includes('](docs/components/') && !line.includes('](docs/components/README.md)'))
    expect(lines).toHaveLength(Object.keys(files).filter(isComponentPage).length)
    for (const line of lines) expect(line).toMatch(/ Best for: .+ Not for: .+\.$/)
  })

  it('write DESIGN.md as one short file that refers to every component page and nothing missing', () => {
    const design = files['public/DESIGN.md']
    const links = [...design.matchAll(/\]\(([^)]+)\)/g)].map(match => `public/${match[1]}`)
    expect(links.filter(link => !(link in files))).toEqual([])
    // The spec's external references: an inline code span that is all `@<path>`, resolved from the
    // folder DESIGN.md is in. tokens.json is written by `npm run tokens`, not by this generator.
    const refs = [...design.matchAll(/`@([^`\s#]+\.[a-z]+)(?:#[^`\s]+)?`/g)].map(match => `public/${match[1]}`)
    expect(refs.filter(ref => !(ref in files))).toEqual([])
    expect(refs.filter(ref => ref.startsWith('public/docs/components/'))).toHaveLength(Object.keys(files).filter(isComponentPage).length)
    expect(design).toMatch(/`font-display`: `"Oxanium"/)
    expect(design).toContain('`--color-surface-base`')
    // 18.1 kB when written (2026-10-26). It links the pages rather than inlining them.
    // Moved to 23.5 kB with Terminal and its 17 tokens (2026-11-01).
    // Moved to 21.5 kB with Panel and CodeBlock (2026-10-30): each component adds a linked line.
    // Moved to 27 kB with the 30 category colour tokens (Badge `color`, 2026-11-03): one table
    // row each, with the shortest use line that still says "a label, not a status".
    // Moved to 29 kB with the 18 severity tokens (Badge `severity`, 2026-11-12): one row each,
    // the use line already cut to "Solid Badge severity=N: the fill."; the rows alone are ~1.4 kB.
    // Moved to 30.5 kB with six components and four tokens (data font, state ladder, overlay,
    // 2026-11-16): one linked line per component and one table row per token.
    // Moved to 50 kB with the DESIGN.md format (2026-11-24): the tokens moved into YAML front
    // matter (about 8 kB of colour, both themes) with the pairs the linter checks (about 13 kB),
    // and the Value column left the body tables, which now carry the use only.
    // Moved to 63 kB with the spec's November additions (2026-11-25): 20 component recipes with
    // their states (about 6 kB of YAML), motion tokens, four more type roles, Voice & Content's six
    // topics, explicit Do and Don't lists, Responsive Behavior and Known Gaps.
    // Moved to 64 kB with the NavRail's label-nav type role and its named exception to the
    // text-size rule (0.17.1): one front-matter entry, one table row and the rule's extra clause
    // in three places.
    // Moved to 65 kB with the dense type roles (0.18.0): three front-matter entries, three table
    // rows and the size rule's extra sentence.
    // Moved to 65.5 kB with the content-arrival motion role (0.18.0): one front-matter entry and
    // one table row.
    // Moved to 66 kB with the value-switch and card-move motion roles (0.18.0, 2026-12-06): two
    // front-matter entries and two table rows.
    // Moved to 74 kB with rule levels (2026-12-09): Do's and Don'ts list every AGENTS.md rule, 67
    // of them with a level tag and an address, where they were 20 hand-picked restatements.
    expect(design.length).toBeLessThan(74_000)
  })

  // DESIGN.md follows Google Labs' DESIGN.md format, and this runs the published linter on it, the
  // same one `npx -p @google/design.md designmd lint public/DESIGN.md` runs. Warnings fail too:
  // each one is a token a tool would drop, a pair below AA, or a section out of the spec's order.
  // One is expected: 0.4.0 predates the spec's `motion` group (added 2026-11-17, google-labs-code/
  // design.md#182) and calls it `token-like-ignored`. The allowance is that exact finding, and
  // the second expect fails once a linter that reads `motion` is installed, so it gets removed.
  it('write DESIGN.md that the official DESIGN.md linter passes with no error or warning but the motion one', () => {
    const report = lint(files['public/DESIGN.md'])
    const problems = report.findings.filter(finding => finding.severity !== 'info')
    const motion = (finding: (typeof problems)[number]) => finding.severity === 'warning' && /^"motion" looks like a design-token map/.test(finding.message)
    expect(problems.filter(finding => !motion(finding))).toEqual([])
    expect(problems.filter(motion), 'the installed linter reads `motion` now: drop this allowance').toHaveLength(1)
    // The spec's sections in the spec's order, then the two the spec leaves to the author, which
    // its order check skips.
    expect(report.sections).toEqual([
      'Overview',
      'Colors',
      'Typography',
      'Layout',
      'Elevation & Depth',
      'Shapes',
      'Motion & Micro-interaction',
      'Voice & Content Strategy',
      'Components',
      "Do's and Don'ts",
      'Responsive Behavior',
      'Known Gaps',
    ])
    // Not vacuous: the linter resolved the pairs and measured them.
    expect(report.designSystem.components.size).toBeGreaterThan(100)
  })

  it('give DESIGN.md every semantic colour at the value the theme files resolve to', () => {
    const { colors } = lint(files['public/DESIGN.md']).designSystem
    const rgba = (value: string) => {
      const hex = value.match(/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i)
      if (hex) return { r: parseInt(hex[1], 16), g: parseInt(hex[2], 16), b: parseInt(hex[3], 16), a: 1 }
      const fn = value.match(/^rgba\((\d+), (\d+), (\d+), ([\d.]+)\)$/)
      if (!fn) throw new Error(`Unexpected colour value ${value}`)
      return { r: Number(fn[1]), g: Number(fn[2]), b: Number(fn[3]), a: Number(fn[4]) }
    }
    const resolved = (path: string) => {
      const colour = colors.get(path)
      return colour && { r: colour.r, g: colour.g, b: colour.b, a: colour.a ?? 1 }
    }
    const manifest = JSON.parse(sourceFiles(['public/manifest'], /^tokens\.json$/)[0].text)
    const semantic = manifest.tokens.filter(
      (token: { layer: string; name: string }) => token.layer === 'semantic' && !token.name.startsWith('--color-terminal-'),
    )
    expect(semantic.length).toBeGreaterThan(80)
    for (const token of semantic as { name: string; value: string | { dark: string; light: string } }[]) {
      const key = token.name.replace(/^--color-/, '')
      if (typeof token.value === 'string') expect(resolved(key), token.name).toEqual(rgba(token.value))
      else for (const theme of ['dark', 'light'] as const) expect(resolved(`${theme}.${key}`), `${token.name} ${theme}`).toEqual(rgba(token.value[theme]))
    }
    expect(resolved('primary')).toEqual(resolved('accent-signal-fill'))
  })

  it('read every DESIGN.md type role, motion and recipe off source that still sets it', () => {
    const sources = new Map(sourceFiles(['src/components', 'src/styles', 'src/lib'], /\.(tsx?|css)$/).map(file => [file.path, file.text]))
    for (const role of TYPE_ROLES) {
      expect(sources.get(role.evidence.file), `${role.name}: ${role.evidence.file}`).toContain(role.evidence.classes)
    }
    for (const item of [...MOTION_ROLES, ...COMPONENT_RECIPES]) {
      for (const classes of item.evidence.classes) expect(sources.get(item.evidence.file), `${item.name}: ${item.evidence.file}`).toContain(classes)
    }
    // The spec recommends 9 to 15 type levels.
    expect(TYPE_ROLES.length).toBeGreaterThanOrEqual(9)
    // Each recipe is in the front matter under its name, or a -dark/-light pair of it.
    const { components } = lint(files['public/DESIGN.md']).designSystem
    for (const recipe of COMPONENT_RECIPES) {
      expect(components.has(recipe.name) || (components.has(`${recipe.name}-dark`) && components.has(`${recipe.name}-light`)), recipe.name).toBe(true)
    }
  })

  it('define the dense type roles label, caption and micro, set by the theme and used by components', () => {
    const dense = { label: ['13px', '0.8125rem', '1.125rem'], caption: ['12px', '0.75rem', '1rem'], micro: ['11px', '0.6875rem', '0.9375rem'] }
    const theme = sourceFiles(['src/styles'], /^tailwind\.css$/)[0].text
    for (const [name, [px, size, leading]] of Object.entries(dense)) {
      const role = TYPE_ROLES.find(entry => entry.name === name)
      expect(role, name).toBeDefined()
      expect(role?.size).toBe(px)
      expect(role?.evidence.classes, name).toContain(`text-${name}`)
      // The role's own evidence is a real file and class (the test above checks it stays there).
      expect(theme, name).toContain(`--text-${name}: ${size};`)
      expect(theme, name).toContain(`--text-${name}--line-height: ${leading};`)
    }
    const text = (name: string) => (TYPE_ROLES.find(entry => entry.name === name)?.use ?? '').toLowerCase()
    expect(text('label')).toContain('table cells')
    expect(text('caption')).toContain('chips')
    expect(text('micro')).toContain('counts')
    // The size rule allows the three only for dense data and metadata, never prose.
    expect(files['public/DESIGN.md']).toMatch(/`label`, `caption` and `micro`[^\n]*dense data and metadata[^\n]*never prose/)
  })

  it("list every AGENTS.md rule, with its level and address, in llms-guidelines.txt, the skill and DESIGN.md's Do's and Don'ts", () => {
    const { rules } = JSON.parse(files['public/manifest/rules.json']) as { rules: { address: string; level: string; statement: string }[] }
    expect(rules.length).toBeGreaterThan(50)
    const skill = Object.entries(files).filter(([path]) => path.startsWith('skills/division-ds/')).map(([, text]) => text).join('\n')
    const design = files['public/DESIGN.md']
    const dont = design.indexOf("### Don't")
    for (const rule of rules) {
      const line = `- **${rule.level.replace('-', ' ').toUpperCase()}** · ${rule.statement} (${rule.address})`
      expect(files['public/llms-guidelines.txt'], rule.address).toContain(line)
      expect(skill, rule.address).toContain(line)
      // Do holds must, should and may; Don't holds should-not and must-not.
      expect(design.indexOf(line) > dont, rule.address).toBe(rule.level.endsWith('-not'))
    }
  })

  it('give every component page its rules, each with a level tag and an address, strongest first', () => {
    const levels = ['MUST', 'SHOULD', 'MAY', 'SHOULD NOT', 'MUST NOT']
    for (const [path, text] of Object.entries(files).filter(([path]) => isComponentPage(path))) {
      const slug = path.slice('public/docs/components/'.length, -'.md'.length)
      expect(text, path).not.toMatch(/^## Do$|^## Don't$|^## Common mistakes$/m)
      const lines = [...text.matchAll(/^- \*\*([A-Z ]+)\*\* · .+ \(([a-z0-9-]+)#[a-z0-9-]+\)$/gm)]
      expect(lines.length, path).toBeGreaterThan(0)
      const order = lines.map(match => levels.indexOf(match[1]))
      expect(order, path).toEqual([...order].sort((a, b) => a - b))
      for (const match of lines) expect([slug, 'division-ds'], path).toContain(match[2])
    }
  })

  // ARC MR-12: a Markdown page that names every component, so absence is a fact an agent can check.
  it('write the component index: every component, its other names, and what is not in the system', () => {
    const index = files['public/docs/components/README.md']
    const { components, notInSystem } = JSON.parse(files['public/manifest/components.json']) as {
      components: { name: string; slug: string; aliases?: string[] }[]
      notInSystem: { name: string; aliases?: string[]; alternatives: { to: string }[] }[]
    }
    expect(index).toContain(`> ${components.length} components: `)
    for (const entry of components) {
      expect(index, entry.name).toContain(`| [${entry.name}](${entry.slug}.md) |`)
      for (const alias of entry.aliases ?? []) expect(index, alias).toContain(`| ${alias} | [${entry.name}](${entry.slug}.md) |`)
    }
    // The names the task and AGENTS.md promise, and TreeView, which zeroheight ARC asked for.
    for (const name of ['Popover', 'Combobox', 'TreeView']) expect(notInSystem.map(item => item.name)).toContain(name)
    const missing = index.slice(index.indexOf('## Not in this system'))
    for (const item of notInSystem) {
      expect(missing, item.name).toContain(`| ${item.name} |`)
      expect(files['public/llms.txt'], item.name).toContain(`- ${item.name}`)
    }
    // Aliases the task names, on the component they belong to.
    const aliasOf = (alias: string) => components.find(entry => entry.aliases?.includes(alias))?.name
    expect(aliasOf('Modal')).toBe('Dialog')
    expect(aliasOf('Toggle')).toBe('Switch')
    expect(aliasOf('Drawer')).toBe('Sheet')
    // Every link on the index resolves to a generated file.
    const links = [...index.matchAll(/\]\(([^)#]+)(?:#[^)]*)?\)/g)].map(match => match[1])
    const resolve = (link: string) => new URL(link, 'file:///public/docs/components/').pathname.slice(1)
    expect(links.filter(link => !(resolve(link) in files) && resolve(link) !== 'public/manifest/tokens.json')).toEqual([])
  })

  it('link the index from the top of every component page, with the count', () => {
    const count = Object.keys(files).filter(isComponentPage).length
    for (const [path, text] of Object.entries(files).filter(([path]) => isComponentPage(path))) {
      const top = text.slice(0, text.indexOf('## Import'))
      expect(top, path).toContain(`- One of ${count} components: see [the index](README.md)`)
    }
    expect(files['public/docs/components/dialog.md']).toContain('- **Other names:** Modal, Modal dialog')
    expect(files['public/llms.txt']).toContain('Other names: Modal, Modal dialog.')
  })

  it('keep the index small enough to read whole', () => {
    // 20 kB held 58 components; the nine added on 2026-10-15 (monitoring and assistant) brought it
    // to about 22 kB after their index lines were trimmed, so the cap moved with the count.
    // 25.5 kB from 2026-10-30, when Panel and CodeBlock took it just over 24 kB.
    // 28.5 kB from 2026-11-16: six components (KnowledgeGraph, MeterRow, PanelHeader, LogFeed,
    // SegmentedMeter, StatusChip) took it to about 27.4 kB, one line each.
    // 29.5 kB from 2026-11-25: SidePanel, CommentThread and Attachments added three lines (about 1.4 kB).
    // 0.17.0 adds four components; the index grows with them.
    // 32 kB from 2026-12-09: the rules in brief carry a level tag and an address each, and the
    // index links manifest/rules.json.
    // 37 kB from 2026-12-09 (ARC MR-12), from 31.7 kB: each line names the component's other
    // names (Modal for Dialog), about 2.3 kB in all, and "Not in this system" lists 21 names with
    // what to use instead, one short line each (about 2 kB); their reasons are on the index page.
    expect(files['public/llms.txt'].length).toBeLessThan(37_000)
    // 8 kB until the Assistant copy rule (2026-10-26) took it just over, trimmed to three lines.
    // 8.8 kB from 2026-12-04: the one-primary-button rule joined the Buttons paragraph.
    // 8.9 kB from 0.18.0: the text-size rule names the dense type roles.
    // 9 kB from 0.18.0: the loading and arrival rules name useDelayedLoading and the arrival classes.
    // 14 kB from 2026-12-09: every rule is its own bullet with a level tag and an address, 67
    // rules where the paragraphs held about 45, and each reason is written into its sentence.
    expect(files['public/llms-guidelines.txt'].length).toBeLessThan(14_000)
  })
})
