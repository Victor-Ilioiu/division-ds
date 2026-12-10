import { describe, expect, it } from 'vitest'
import {
  componentMarkdown,
  componentsBundle,
  extractRules,
  guidelinesFile,
  importLines,
  llmsIndex,
  manifestEntry,
  ruleHeadlines,
  rulesByTopic,
  rulesManifest,
  SKILL_TOPICS,
  skillFiles,
  systemRules,
  tokensBundle,
} from './agent-docs.mjs'

const meta = {
  name: 'Badge',
  title: 'Badge',
  tier: 'atoms',
  slug: 'badge',
  summary: 'A status chip. Six tones.',
  whenToUse: [
    { level: 'should', statement: 'Labelling a status with a word.' },
    { level: 'should-not', statement: 'A filter the person can remove.', alternatives: [{ to: 'Tag', note: 'the chip has a remove button.' }] },
  ],
  alternatives: [{ to: 'StatusChip', note: 'the state is one short word in a dense row.' }],
  requires: ['A word inside it.'],
  anatomy: [{ part: 'Chip', description: 'Mono, uppercase.' }],
  props: [
    { name: 'tone', type: "'ok' | 'hostile'", default: "'ok'", description: 'The status.' },
    { name: 'dot', type: 'boolean', description: 'A marker\nbeside the text.' },
  ],
  keyboard: { none: 'Not focusable: a status word, read in place with the row it sits beside.' },
  rules: [
    { sameAs: 'status-with-word', level: 'must', example: { wrong: '<Badge />', right: '<Badge>Sale</Badge>' } },
    { id: 'short-label', level: 'should', statement: 'Keep the label to a word or two, so a column of badges stays scannable.' },
  ],
}
// Two system rule blocks, the shape the AGENTS.md rules section has.
const RULES = [
  '## Rules',
  '',
  'Intro line.',
  '',
  '<!-- topic: core -->',
  '',
  '**Imports.** Paths are from the root.',
  '- **MUST** · Import a component from its own file. (division-ds#import-own-file)',
  '- **SHOULD NOT** · Import from a tier barrel, because it pulls in',
  '  the chart library. (division-ds#no-tier-barrels)',
  '',
  '**Status tones.**',
  '- **MUST** · Pair every status colour with a word, because colour alone is not a status. (division-ds#status-with-word)',
].join('\n')
const AGENTS = `# Title\n\n<!-- rules:start -->\n${RULES}\n<!-- rules:end -->\n`
const blocks = systemRules(AGENTS)
const system = new Map(blocks.flatMap(block => block.rules).map(rule => [rule.id, rule]))
const entry = manifestEntry(meta, {
  imports: [{ names: ['Badge'], from: 'src/components/atoms/badge/Badge' }],
  examples: [{ caption: 'Tones', source: '<Badge tone="ok">Nominal</Badge>' }],
  source: 'src/components/atoms/badge/Badge.tsx',
  system,
})

describe('manifestEntry', () => {
  it('adds what was read from the code and where the page is', () => {
    expect(entry).toMatchObject({ docs: '/docs/components/badge.md', source: 'src/components/atoms/badge/Badge.tsx' })
    expect(entry.examples).toHaveLength(1)
  })

  it('leaves out optional fields a component does not have', () => {
    const bare = manifestEntry({ ...meta, requires: undefined }, { imports: [], examples: [], source: '', system })
    expect(bare).not.toHaveProperty('requires')
  })

  it('resolves a reference to a system rule to its words and address, and addresses its own rules by slug', () => {
    expect(entry.rules).toEqual([
      {
        id: 'status-with-word',
        level: 'must',
        statement: 'Pair every status colour with a word, because colour alone is not a status.',
        address: 'division-ds#status-with-word',
        sameAs: 'division-ds#status-with-word',
        example: { wrong: '<Badge />', right: '<Badge>Sale</Badge>' },
      },
      { id: 'short-label', level: 'should', statement: 'Keep the label to a word or two, so a column of badges stays scannable.', address: 'badge#short-label' },
    ])
    expect(() => manifestEntry(meta, { imports: [], examples: [], source: '' })).toThrow(/status-with-word/)
  })
})

describe('componentMarkdown', () => {
  const page = componentMarkdown(entry, { slugs: new Map([['Tag', 'tag']]) })

  it('opens with the name and the summary, and its first section is when to use it', () => {
    expect(page.startsWith('# Badge\n\n> A status chip. Six tones.\n\n')).toBe(true)
    expect(page.match(/^## .+$/gm).slice(0, 2)).toEqual(['## When to use', '## Import'])
    expect(page).toContain('- **SHOULD** · Labelling a status with a word.\n')
    // A component the page knows is a link to its page; one it does not stays a name.
    expect(page).toContain('- **SHOULD NOT** · A filter the person can remove. Use [Tag](tag.md) instead when the chip has a remove button.\n')
    expect(page).toContain('### Similar components\n\n- Use StatusChip instead when the state is one short word in a dense row.\n')
    expect(page.indexOf('## When to use')).toBeLessThan(page.indexOf('## Rules'))
  })

  it('states the import as code', () => {
    expect(importLines(entry)).toBe("import { Badge } from 'src/components/atoms/badge/Badge'")
    expect(page).toContain("```tsx\nimport { Badge } from 'src/components/atoms/badge/Badge'\n```")
  })

  it('escapes the pipes of a union type so the table keeps its columns, and flattens a multi-line cell', () => {
    expect(page).toContain("| `tone` | `'ok' \\| 'hostile'` | `'ok'` | The status. |")
    expect(page).toContain('| `dot` | `boolean` |  | A marker beside the text. |')
  })

  it('carries requirements and examples as source', () => {
    expect(page).toContain('## Requires\n\n- A word inside it.')
    expect(page).toContain('### Tones\n\n```tsx\n<Badge tone="ok">Nominal</Badge>\n```')
  })

  it('lists the rules strongest first, each with its level as a tag and its address', () => {
    expect(page).toContain(
      '## Rules\n\n' +
        'Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119).'
    )
    expect(page).toContain(
      '- **MUST** · Pair every status colour with a word, because colour alone is not a status. (division-ds#status-with-word)\n' +
        '- **SHOULD** · Keep the label to a word or two, so a column of badges stays scannable. (badge#short-label)\n'
    )
  })

  it("puts a rule's code after the list, under its address, wrong then right", () => {
    const example = page.slice(page.indexOf('### Example: division-ds#status-with-word'))
    expect(example).toMatch(/^### Example: division-ds#status-with-word\n\nMUST · Pair every/)
    expect(example.indexOf('Wrong:')).toBeLessThan(example.indexOf('Right:'))
    expect(example).toContain('```tsx\n<Badge />\n```')
  })

  it('says so, with the reason, when a component takes no keyboard input', () => {
    expect(page).toContain(
      '## Keyboard\n\nTakes no keyboard input. Not focusable: a status word, read in place with the row it sits beside.\n'
    )
  })

  it('lists one key per row, before the examples, so a reader that stops early still reaches it', () => {
    const keyed = componentMarkdown({
      ...entry,
      keyboard: [
        { key: 'Tab', does: 'Moves focus to the chip in page order.' },
        { key: 'Shift+Tab', does: 'Moves focus back to the stop before it.' },
      ],
      examples: [{ caption: 'One', source: '<Badge>Sale</Badge>' }],
    })
    expect(keyed).toContain('| Key | What happens |\n|---|---|\n| `Tab` | Moves focus to the chip in page order. |\n| `Shift+Tab` |')
    expect(keyed.indexOf('## Keyboard')).toBeLessThan(keyed.indexOf('## Examples'))
  })
})

describe('the index and the bundles', () => {
  it('llmsIndex follows the llms.txt shape and links each component page', () => {
    const index = llmsIndex([entry], { blocks })
    expect(index.startsWith('# Division DS\n\n> ')).toBe(true)
    // The summary's first sentence only: the rest of the line is spent on choosing.
    expect(index).toContain(
      '## Atoms\n\n- [Badge](docs/components/badge.md): A status chip. Best for: Labelling a status with a word. Not for: A filter the person can remove. Use Tag instead.\n'
    )
    expect(index).toContain('- **Imports.** MUST · Import a component from its own file. (division-ds#import-own-file)')
  })

  it('ruleHeadlines takes the first rule of each block, with its level and address', () => {
    expect(ruleHeadlines(blocks)).toEqual([
      '**Imports.** MUST · Import a component from its own file. (division-ds#import-own-file)',
      '**Status tones.** MUST · Pair every status colour with a word, because colour alone is not a status. (division-ds#status-with-word)',
    ])
  })

  it('rulesManifest writes the system rules as data, a continued bullet joined into one sentence', () => {
    const data = JSON.parse(rulesManifest(blocks, [{ address: 'division-ds#old', retired: '2026-12-09', reason: 'Merged.' }]))
    expect(data.levels).toEqual(['must', 'should', 'may', 'should-not', 'must-not'])
    expect(data.rules[1]).toEqual({
      id: 'no-tier-barrels',
      address: 'division-ds#no-tier-barrels',
      level: 'should-not',
      statement: 'Import from a tier barrel, because it pulls in the chart library.',
      topic: 'core',
      title: 'Imports',
    })
    expect(data.retired).toHaveLength(1)
  })

  it('componentsBundle writes each prop as a signature', () => {
    const bundle = componentsBundle([entry])
    expect(bundle).toContain("- `tone: 'ok' \\| 'hostile' = 'ok'` The status.")
    expect(bundle).toContain('Requires: A word inside it.')
    expect(bundle).toContain('Keyboard:\n\n- Takes no keyboard input. Not focusable:')
    expect(bundle).not.toContain('Nominal')
  })

  it('tokensBundle lists what can be chosen and only names the ramps', () => {
    const bundle = tokensBundle({
      rule: 'Semantic only.',
      tokens: [
        { name: '--color-signal-500', layer: 'primitive', value: '#f2550f' },
        { name: '--color-text-primary', layer: 'semantic', value: { dark: '#eee', light: '#111' }, use: 'Body text.' },
        { name: '--spacing-4', layer: 'spacing', value: '16px', use: 'Default padding.' },
      ],
    })
    expect(bundle).toContain('| `--color-text-primary` | Body text. | `dark #eee, light #111` |')
    expect(bundle).toContain('| `--spacing-4` | Default padding. | `16px` |')
    expect(bundle).toContain('`--color-signal`')
    expect(bundle).not.toContain('--color-signal-500')
  })
})

describe('the rules, once, in three places', () => {
  const agents = `# Title\n\n<!-- rules:start -->\n${RULES}\n<!-- rules:end -->\n\n## After`

  it('extractRules takes the marked section and fails without the markers', () => {
    // Topic markers out, and a wrapped bullet joined onto one line: one rule per line in every output.
    expect(extractRules(agents)).toBe(RULES.replace('<!-- topic: core -->\n\n', '').replace('pulls in\n  the chart', 'pulls in the chart'))
    expect(() => extractRules('# No markers')).toThrow(/rules:start/)
  })

  it('extractRules drops the topic markers, so no output carries them', () => {
    expect(extractRules(TOPICAL)).not.toContain('<!--')
    expect(extractRules(TOPICAL)).toContain('Intro line.\n\n**Imports.** Import from the file.')
  })

  it('guidelinesFile carries them, levels and addresses included, without the heading', () => {
    expect(guidelinesFile(RULES)).toContain('- **MUST** · Import a component from its own file. (division-ds#import-own-file)')
    expect(guidelinesFile(RULES)).not.toContain('## Rules')
  })
})

// A rules block with one marked rule per topic, the shape AGENTS.md has.
const TOPIC_RULES = Object.keys(SKILL_TOPICS).map(name => `<!-- topic: ${name} -->\n\n**${name} rule.** About ${name}.`)
const TOPICAL = [
  '# Title',
  '',
  '<!-- rules:start -->',
  '## Rules\n\nIntro line.\n\n<!-- topic: core -->\n\n**Imports.** Import from the file. Not the barrel.',
  '',
  TOPIC_RULES.join('\n\n'),
  '<!-- rules:end -->',
].join('\n')

describe('the skill, split by topic', () => {
  const split = rulesByTopic(TOPICAL)
  const skill = skillFiles(split, 47)

  it('puts every rule in exactly one file: core in SKILL.md, the rest in its topic file', () => {
    expect(split.intro).toBe('## Rules\n\nIntro line.')
    expect(split.core).toBe('**Imports.** Import from the file. Not the barrel.')
    for (const name of Object.keys(SKILL_TOPICS)) {
      const holders = Object.entries(skill).filter(([, text]) => text.includes(`**${name} rule.**`))
      expect(holders.map(([path]) => path), name).toEqual([`topics/${name}.md`])
    }
    expect(Object.values(skill).filter(text => text.includes('**Imports.**'))).toHaveLength(1)
    expect(skill['SKILL.md']).toContain('**Imports.** Import from the file.')
  })

  it('writes the core with frontmatter, the plan-first step and an index of every topic and command', () => {
    const core = skill['SKILL.md']
    expect(core.startsWith('---\nname: division-ds\ndescription: ')).toBe(true)
    expect(core).toContain('47 components')
    expect(core).toContain('## Plan first')
    expect(core).toContain('division-ds check')
    for (const path of Object.keys(skill).filter(path => path !== 'SKILL.md')) expect(core, path).toContain(`\`${path}\``)
    expect(Object.keys(skill).filter(path => path.startsWith('commands/')).sort()).toEqual(
      ['commands/add.md', 'commands/build.md', 'commands/fix.md', 'commands/review.md']
    )
    expect(Object.values(skill).join('\n')).not.toContain('<!--')
  })

  it('build plans states before code', () => {
    const build = skill['commands/build.md']
    for (const state of ['empty', 'loading', 'error', 'success', 'disabled or no permission']) expect(build).toContain(state)
    expect(build.indexOf('**States.**')).toBeLessThan(build.indexOf('**Write.**'))
  })

  it('fails on a rule outside a topic, an unknown topic, or a topic with no rules', () => {
    const wrap = body => `<!-- rules:start -->\n${body}\n<!-- rules:end -->`
    expect(() => rulesByTopic(wrap('**Loose.** No marker.'))).toThrow(/before the first/)
    expect(() => rulesByTopic(wrap('<!-- topic: nonsense -->\n\n**X.** Y.'))).toThrow(/unknown rules topic/)
    expect(() => rulesByTopic(wrap('<!-- topic: core -->\n\n**X.** Y.'))).toThrow(/no rules under <!-- topic: colour/)
  })
})
