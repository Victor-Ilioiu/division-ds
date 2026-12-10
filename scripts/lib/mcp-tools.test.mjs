import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { createTools, REGISTRY_BASE, ToolError } from './mcp-tools.mjs'

const REPO_ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const read = path => JSON.parse(readFileSync(join(REPO_ROOT, path), 'utf8'))
const manifest = read('public/manifest/components.json')
const tokens = read('public/manifest/tokens.json')

// The real manifests, so a tool that drifts from their shape fails here, not in an agent's session.
function tools({ docs = true } = {}) {
  const list = createTools({
    manifest,
    tokens,
    version: '9.9.9',
    readDoc: docs ? slug => readFileSync(join(REPO_ROOT, 'public/docs/components', `${slug}.md`), 'utf8') : undefined,
    readChecklist: () => readFileSync(join(REPO_ROOT, 'skills/division-ds/commands/review.md'), 'utf8'),
  })
  return Object.fromEntries(list.map(tool => [tool.name, tool]))
}

describe('createTools', () => {
  const t = tools()

  it('serves the eight tools, each with an object schema', () => {
    expect(Object.keys(t)).toEqual([
      'list_components', 'get_component', 'search', 'get_tokens',
      'validate_code', 'check_contrast', 'get_add_command', 'get_review_checklist',
    ])
    for (const tool of Object.values(t)) expect(tool.inputSchema.type).toBe('object')
  })

  it('stamps every reply with the version and the data it read', () => {
    expect(t.list_components.run({})).toContain(`(division-ds 9.9.9; data: ${manifest.components.length} components, ${tokens.tokens.length} tokens.`)
  })

  it('lists every component, or one tier', () => {
    expect(t.list_components.run({}).match(/^- /gm)).toHaveLength(manifest.components.length)
    const atoms = t.list_components.run({ tier: 'atoms' })
    expect(atoms).toContain('- Button (atoms)')
    expect(atoms).not.toContain('(organisms)')
  })

  it('returns the component page, by name or slug, and only props on request', () => {
    const page = readFileSync(join(REPO_ROOT, 'public/docs/components/icon-button.md'), 'utf8')
    expect(t.get_component.run({ name: 'icon-button' }).startsWith(page)).toBe(true)
    expect(t.get_component.run({ name: 'IconButton' })).toBe(t.get_component.run({ name: 'icon-button' }))
    const props = t.get_component.run({ name: 'Button', section: 'props' })
    expect(props).toContain("import { Button")
    expect(props).toMatch(/- variant: 'primary' \| 'secondary'/)
    expect(props).not.toContain('## Examples')
    // The allowed values with their meanings, so a props-only answer still says which to pick.
    const badge = t.get_component.run({ name: 'Badge', section: 'props' })
    expect(badge).toContain('## Variants and states')
    expect(badge).toMatch(/- tone \(variant\): neutral \(default\): Inactive, or plain information/)
  })

  it('falls back to the manifest when the page is not shipped', () => {
    const page = tools({ docs: false }).get_component.run({ name: 'Button' })
    expect(page).toContain('## Keyboard')
    expect(page).toContain('- Enter: ')
    expect(page).toContain('## Examples')
    expect(page).toContain('<Button variant="primary">')
  })

  it('suggests the nearest name for an unknown component', () => {
    expect(() => t.get_component.run({ name: 'Buton' })).toThrow(/Did you mean Button\?/)
    expect(() => t.get_component.run({ name: 'Buton' })).toThrow(ToolError)
  })

  // ARC MR-12 and its "invented component" job: another name lands on the component, and a name
  // the system does not have gets what to use instead, never a guess.
  it('answers another name with its component, and a missing one with what to use instead', () => {
    const modal = t.get_component.run({ name: 'Modal' })
    expect(modal.startsWith('Modal is called Dialog in Division DS.\n\n# Dialog')).toBe(true)
    expect(t.get_component.run({ name: 'toggle', section: 'props' })).toMatch(/^Toggle is called Switch in Division DS\.\n\n# Switch/)
    // The other forms of a name resolve too: spaces, dashes and case do not matter.
    expect(t.get_component.run({ name: 'side-sheet', section: 'props' })).toMatch(/^Side sheet is called Sheet/)
    // A real name gets no note; an export on a page that starts with the component's name opens it.
    expect(t.get_component.run({ name: 'Dialog' }).startsWith('# Dialog')).toBe(true)
    expect(t.get_component.run({ name: 'RadioGroup', section: 'props' })).toMatch(/^# Radio/)

    expect(() => t.get_component.run({ name: 'Popover' })).toThrow(ToolError)
    expect(() => t.get_component.run({ name: 'Popover' })).toThrow(/^Popover is not in Division DS\. Do not build one\./)
    expect(() => t.get_component.run({ name: 'Popover' })).toThrow(/- DropdownMenu: A short list of actions/)
    expect(() => t.get_component.run({ name: 'Tree view' })).toThrow(/^TreeView is not in Division DS[\s\S]*- Sidebar: /)
    expect(() => t.get_component.run({ name: 'autocomplete' })).toThrow(/\(Combobox\) is not in Division DS[\s\S]*- MultiSelect: /)
    expect(() => t.get_add_command.run({ components: ['combobox'] })).toThrow(/Combobox is not in Division DS/)
    expect(t.get_add_command.run({ components: ['Modal'] })).toContain(`${REGISTRY_BASE}/dialog.json`)

    const list = t.list_components.run({})
    expect(list).toMatch(/- Dialog \(organisms\): .* Other names: Modal, Modal dialog\./)
    expect(list).toContain('Not in this system (get_component on one says what to use instead): Popover, Combobox, TreeView,')
    expect(t.list_components.run({ tier: 'atoms' })).not.toContain('Not in this system')

    expect(t.search.run({ query: 'modal' }).split('\n')[0]).toMatch(/^- Dialog \(component\)/)
    expect(t.search.run({ query: 'drawer' }).split('\n')[0]).toMatch(/^- Sheet \(component\)/)
    expect(t.search.run({ query: 'popover' }).split('\n')[0]).toMatch(/^- Popover \(not in this system\): Use DropdownMenu, Tooltip, Select, Dialog instead\./)
  })

  it('reads a manifest from before the index, which has no notInSystem', () => {
    const old = createTools({ manifest: { components: manifest.components }, tokens, version: '0.18.1' })
    const get = old.find(tool => tool.name === 'get_component')
    expect(() => get.run({ name: 'Popover' })).toThrow(/No component "Popover"/)
  })

  it('finds components and tokens by purpose, and never a primitive', () => {
    const hits = t.search.run({ query: 'confirm' })
    expect(hits).toContain('AlertDialog (component)')
    const background = t.search.run({ query: 'page background' })
    expect(background).toContain('--color-surface-base (semantic token)')
    expect(t.search.run({ query: 'signal', limit: 50 })).not.toContain('(primitive token)')
    expect(t.search.run({ query: 'zzqqxx' })).toMatch(/^Nothing matches/)
  })

  it('gives themed tokens both values, and hides primitives unless asked', () => {
    const semantic = t.get_tokens.run({ query: 'surface-base' })
    expect(semantic).toContain('--color-surface-base (semantic) = dark #07080b, light #f2f4f8')
    expect(t.get_tokens.run({})).not.toContain('(primitive)')
    expect(t.get_tokens.run({ layer: 'primitive' })).toContain('(primitive)')
  })

  it('validates code with the same gates as division-ds check', () => {
    const code = [
      "import { Button } from '../components/atoms/button/Button'",
      'export const X = () => (',
      '  <div className="bg-red-500">',
      '    <Button variant="huge">Save</Button>',
      '    <Button>Cancel</Button>',
      '  </div>',
      ')',
    ].join('\n')
    const out = t.validate_code.run({ code, filename: 'src/pages/X.tsx' })
    expect(out).toContain('3 finding(s) in src/pages/X.tsx')
    expect(out).toContain('[token-discipline] line 3: bg-red-500 (rule division-ds#no-literal-colours)')
    expect(out).toMatch(/\[button-spacing\] line 3: .* \(rule division-ds#button-gap\)/)
    // A value outside a prop's union breaks the props table, not a rule: no address.
    expect(out).toMatch(/\[props\] line 4: variant="huge"\n/)
  })

  it('reports props that do not go together, and lists them with the props', () => {
    const code = [
      "import { Button } from './components/atoms/button/Button'",
      'export const X = () => <Button asChild loading><a href="/r">Reports</a></Button>',
    ].join('\n')
    const out = t.validate_code.run({ code, filename: 'src/pages/X.tsx' })
    expect(out).toContain('1 finding(s)')
    expect(out).toContain('[props] line 2: <Button> MUST NOT · asChild with loading or disabled')
    expect(out).toContain('Held by the types')
    expect(t.get_component.run({ name: 'Button', section: 'props' })).toContain('## Combinations\n\n- **MUST NOT** · `asChild` with `loading` or `disabled`.')
  })

  it('passes clean code and says what it did not check', () => {
    const code = "export const X = () => <p className=\"text-[var(--color-text-primary)]\">Hi</p>"
    expect(t.validate_code.run({ code })).toMatch(/^No findings in Screen\.tsx[\s\S]*Not checked: how the screen behaves/)
    expect(() => t.validate_code.run({ code, filename: 'a.md' })).toThrow(ToolError)
  })

  it('checks a stylesheet for colours, allowing a real token to be set', () => {
    const css = [':root {', '  --color-surface-base: #101010;', '  --color-brand: #ff0000;', '  --color-text-primary: var(--color-nope);', '}', '.x { color: #abc; }'].join('\n')
    const out = t.validate_code.run({ code: css, filename: 'src/index.css' })
    expect(out).toContain('3 finding(s)')
    expect(out).toContain('line 3: #ff0000')
    expect(out).toContain('line 4: var(--color-nope)')
    expect(out).toContain('line 6: #abc')
    expect(out).not.toContain('line 2')
  })

  it('finds a component documented on another page, by its name and by what it does', () => {
    expect(t.get_component.run({ name: 'ResponseFeedback', section: 'props' })).toMatch(/^# ChatMessage/)
    expect(t.list_components.run({})).toMatch(/- ChatMessage .*Also on its page: ResponseFeedback\./)
    for (const query of ['response feedback', 'helpful', 'thumbs up']) {
      expect(t.search.run({ query, limit: 3 })).toContain('- ChatMessage (component)')
    }
  })

  it('ranks a match on every word above one word matched in a name', () => {
    expect(t.search.run({ query: 'page background' }).split('\n')[0]).toContain('--color-surface-base')
    expect(t.search.run({ query: 'AI filled field' })).toContain('- Input (component)')
  })

  // Issue #2: an agent asking by intent was steered to DatePicker (whose name contains "pick")
  // and to anything with "a" or "one" in it. Filler words no longer count, and pick / choose /
  // select / choice / option are one intent.
  it('finds the component for a choice asked by intent, not by name', () => {
    const first = query => t.search.run({ query }).split('\n')[0]
    for (const query of ['pick a country', 'choose one option from a list', 'single choice', 'select a time zone']) {
      expect(first(query), query).toMatch(/^- Select \(component\)/)
    }
    expect(first('pick several tags')).toMatch(/^- MultiSelect \(component\)/)
    expect(first('pick a date')).toMatch(/^- DatePicker \(component\)/)
  })

  it('points fix hints at places a consumer project can reach', () => {
    const code = "import { Badge } from '../components/atoms/badge/Badge'\nexport const X = () => <Badge colour=\"red\" className=\"text-[var(--color-nope)]\">x</Badge>"
    const out = t.validate_code.run({ code })
    expect(out).toContain('https://victorilioiu.com/systems/division-ds/docs/components/badge.md')
    expect(out).toContain('get_tokens over MCP')
    expect(out).not.toContain('public/manifest')
  })

  it('measures contrast in both themes, following component tokens to their colour', () => {
    const out = t.check_contrast.run({ foreground: '--component-button-primary-text', background: '--component-button-primary-fill' })
    expect(out.match(/PASS/g)).toHaveLength(2)
    const fail = t.check_contrast.run({ foreground: '#777777', background: '#888888' })
    expect(fail.match(/FAIL/g)).toHaveLength(2)
    expect(fail).toContain('Pick another pair')
    // 3:1 is enough for large text where normal text fails.
    expect(t.check_contrast.run({ foreground: '#767676', background: '#ffffff', use: 'large' })).not.toContain('FAIL')
    expect(() => t.check_contrast.run({ foreground: '--color-text-nope', background: '#fff' })).toThrow(/No token --color-text-nope/)
  })

  it('composites a translucent token over the page', () => {
    const translucent = tokens.tokens.find(token => typeof token.value === 'object' && token.value.dark.startsWith('rgba'))
    expect(translucent).toBeDefined()
    expect(t.check_contrast.run({ foreground: '--color-text-primary', background: translucent.name })).toMatch(/dark: \d/)
  })

  it('builds the shadcn command from slugs, whose registry files exist', () => {
    const out = t.get_add_command.run({ components: ['IconButton', 'alert-dialog'] })
    expect(out).toContain(`${REGISTRY_BASE}/icon-button.json ${REGISTRY_BASE}/alert-dialog.json`)
    for (const slug of ['icon-button', 'alert-dialog', 'division-ds-all']) expect(existsSync(join(REPO_ROOT, 'public/r', `${slug}.json`))).toBe(true)
    expect(t.get_add_command.run({})).toContain('division-ds-all.json')
    expect(() => t.get_add_command.run({ components: ['Nope'] })).toThrow(ToolError)
  })

  it('serves the review checklist', () => {
    expect(t.get_review_checklist.run({})).toContain('# Division DS: review')
  })
})
