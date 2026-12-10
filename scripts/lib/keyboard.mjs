// Keyboard behaviour: `keyboard` in <Name>.meta.ts (type `Keyboard` in src/components/docs/meta.ts).
// Pure functions, no Node APIs and no TypeScript, so the docs site, the generator, the gate and the
// MCP server all import this.
//
// The shape is a DSDS 0.25 definitions section with `context: keyboard` (designsystemdocspec.org):
// each row's `key` is the term and `does` the definition. A component either lists its keys, or
// says `{ none: '<reason>' }`: DSDS has no way to say "takes no keyboard input", so `none` is
// Division DS's own, and a DSDS export puts it under `$extensions`. It is what lets a reader (or a
// grader) skip a component honestly instead of guessing why its table is empty.
//
// What the gate holds (`keyboardProblems`):
//   - A row is one key or one chord, written the way KeyboardEvent.key names the key: `Enter`,
//     `Escape`, `ArrowDown`, `PageUp`, chords joined with `+` (`Shift+Tab`, `Ctrl+K`). Two keys
//     that do the same thing are two rows, so a reader never has to guess whether `Enter Space`
//     means "either" or "together". A key appears once per component; its sentence covers every
//     place it works ("On the trigger, ... In the list, ...").
//   - `does` names the result, not the key again: "Escape: escapes the dialog" says nothing (the
//     circular definition DSDS warns about). Fewer than three words left once the key, the
//     component's name and filler are taken out fails.
//   - A row that closes, dismisses, removes or cancels something says where focus goes.
//   - A key table has a `Tab` row: how focus arrives is the first thing a keyboard user needs.
//   - `none` has a one-sentence reason, and is refused when the component's source renders
//     something focusable (`focusableReason`), since a button or a link always takes keys.

/** The keys a row can name, beside a single letter or digit. Modifiers come first in a chord. */
export const MODIFIERS = ['Ctrl', 'Alt', 'Shift', 'Meta']
const NAMED = [
  'Tab',
  'Enter',
  'Space',
  'Escape',
  'Backspace',
  'Delete',
  'ArrowUp',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'Home',
  'End',
  'PageUp',
  'PageDown',
  ...Array.from({ length: 12 }, (_, i) => `F${i + 1}`),
]
/** Ranges a row may name as one key: typing any letter, or any digit. */
const RANGES = ['A–Z', '0–9']
/** Names people write that KeyboardEvent.key spells differently. */
const SPELLED_AS = {
  Esc: 'Escape',
  '↑': 'ArrowUp',
  '↓': 'ArrowDown',
  '←': 'ArrowLeft',
  '→': 'ArrowRight',
  'Page Up': 'PageUp',
  'Page Down': 'PageDown',
  Control: 'Ctrl',
  Cmd: 'Meta',
  Del: 'Delete',
  Return: 'Enter',
  ' ': 'Space',
}

const isBaseKey = key => NAMED.includes(key) || RANGES.includes(key) || /^[A-Z0-9/?.,;:\[\]\\'`=-]$/.test(key)

/** What is wrong with one row's `key`, as messages; none when it is fine. */
export function keyNameProblems(key) {
  if (typeof key !== 'string' || !key.trim()) return ['the key is empty']
  const parts = key.split('+')
  // `Ctrl++` (the plus key) is not used; a trailing empty part is a mistake.
  if (parts.some(part => !part)) return [`"${key}": join a chord with + and nothing else ("Shift+Tab")`]
  const problems = []
  const base = parts.at(-1)
  const modifiers = parts.slice(0, -1)
  for (const part of parts) {
    if (SPELLED_AS[part]) problems.push(`"${part}" in "${key}": write "${SPELLED_AS[part]}", as KeyboardEvent.key names it`)
  }
  for (const modifier of modifiers) {
    if (!MODIFIERS.includes(modifier) && !SPELLED_AS[modifier]) problems.push(`"${modifier}" in "${key}" is not a modifier (${MODIFIERS.join(', ')})`)
  }
  if (!SPELLED_AS[base] && !isBaseKey(base)) {
    problems.push(`"${base}" in "${key}" is not a key name: use ${NAMED.slice(0, 14).join(', ')}, F1 to F12, A–Z, 0–9 or one character`)
  }
  const order = modifiers.map(modifier => MODIFIERS.indexOf(SPELLED_AS[modifier] ?? modifier))
  if (order.some((index, i) => i > 0 && index < order[i - 1])) problems.push(`"${key}": write the modifiers in the order ${MODIFIERS.join(', ')}`)
  return problems
}

/** Words that carry no meaning of their own in a key's sentence. */
const FILLER = new Set(
  'a an the is are it its it\'s this that these those of to in on at for and or with as by be when while then from into onto key keys press presses pressing pressed does do one'.split(' ')
)
/** What each key name stands for in a sentence, so "Escape: escapes the dialog" restates the key. */
const KEY_WORDS = {
  Escape: ['escape', 'escapes', 'esc'],
  Enter: ['enter', 'enters', 'return'],
  Space: ['space', 'spacebar'],
  Tab: ['tab', 'tabs', 'tabbing'],
  Backspace: ['backspace'],
  Delete: ['delete', 'deletes', 'del'],
  ArrowUp: ['arrow', 'up'],
  ArrowDown: ['arrow', 'down'],
  ArrowLeft: ['arrow', 'left'],
  ArrowRight: ['arrow', 'right'],
  PageUp: ['page', 'up'],
  PageDown: ['page', 'down'],
  Home: ['home'],
  End: ['end'],
  Ctrl: ['ctrl', 'control'],
  Shift: ['shift'],
  Alt: ['alt'],
  Meta: ['meta', 'cmd', 'command'],
}

const words = text =>
  String(text)
    .replace(/`[^`]*`/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean)

/** True when a key's sentence says nothing beyond the key and the component's name: fewer than
 *  three words are left once those and filler are taken out. "Activates it." for Enter on a
 *  Button, "Escapes the dialog." for Escape on a Dialog and "Toggles it." all fail; "Presses the
 *  button and runs its onClick; focus stays on it." does not. */
export function restatesKey(does, key, names = []) {
  const named = new Set([
    ...key.split('+').flatMap(part => KEY_WORDS[part] ?? words(part)),
    ...names.flatMap(words),
  ])
  return words(does).filter(word => !named.has(word) && !FILLER.has(word)).length < 3
}

/** A result that takes something away from where focus is: the sentence has to say where focus
 *  goes next, or a keyboard user is left on nothing. */
const TAKES_AWAY = /\b(clos(e|es|ing)|dismiss(es|ing)?|remov(e|es|ing)|delet(e|es|ing)|cancel(s|ling)?|hides?)\b/i

/** Every problem with one component's `keyboard`, as `slug: what is wrong`. `focusable` is the
 *  reason the source takes focus (`focusableReason`), or null when it does not. */
export function keyboardProblems(meta, focusable = null) {
  const at = `${meta.slug} keyboard`
  const keyboard = meta.keyboard
  if (keyboard === undefined) return [`${at}: missing; list the keys, or write { none: '<why it takes no keyboard input>' }`]
  if (!Array.isArray(keyboard)) {
    if (typeof keyboard !== 'object' || keyboard === null || typeof keyboard.none !== 'string') {
      return [`${at}: is a list of { key, does }, or { none: '<reason>' }`]
    }
    const problems = []
    const reason = keyboard.none.trim()
    if (!/^[A-Z`]/.test(reason) || !/\.$/.test(reason)) problems.push(`${at}: the none reason is a sentence, with a capital and a full stop`)
    if (/[.!?]\s+[A-Z0-9]/.test(reason.replace(/`[^`]*`/g, 'CODE'))) problems.push(`${at}: the none reason is one sentence`)
    if (words(reason).filter(word => !FILLER.has(word)).length < 4) problems.push(`${at}: the none reason says why it takes no keyboard input, and what does ("Not focusable: the button that wraps it takes the focus.")`)
    if (focusable) problems.push(`${at}: none, but the source ${focusable}; list its keys`)
    return problems
  }
  if (keyboard.length === 0) return [`${at}: an empty list; list the keys, or write { none: '<why it takes no keyboard input>' }`]
  const problems = []
  const seen = new Set()
  const names = [meta.name, meta.title]
  for (const row of keyboard) {
    if (!row || typeof row.key !== 'string' || typeof row.does !== 'string') {
      problems.push(`${at}: each row is { key: 'Enter', does: '<what happens>' } (got ${JSON.stringify(row)})`)
      continue
    }
    const where = `${at} ${row.key}`
    problems.push(...keyNameProblems(row.key).map(text => `${where}: ${text}`))
    if (seen.has(row.key)) problems.push(`${where}: listed twice; one row per key, its sentence covering every place it works`)
    seen.add(row.key)
    const does = row.does.trim()
    if (!/^[A-Z`"“]/.test(does) || !/[.)]$/.test(does)) problems.push(`${where}: the result is a sentence, with a capital and a full stop`)
    if (restatesKey(does, row.key, names)) problems.push(`${where}: "${does}" only restates the key; say what happens, and where focus goes`)
    // Tab moves past a Remove or Delete button without removing anything, so it is exempt.
    if (!/^(Shift\+)?Tab$/.test(row.key) && TAKES_AWAY.test(does) && !/\bfocus/i.test(does)) problems.push(`${where}: "${does}" takes something away; say where focus goes after it`)
  }
  if (!seen.has('Tab')) problems.push(`${at}: no Tab row; say where Tab puts focus (the first stop, and what it skips)`)
  return problems
}

/** Radix primitives that render nothing focusable on their own. */
const RADIX_INERT = new Set(['Avatar', 'Progress', 'Separator', 'Slot', 'Label', 'VisuallyHidden', 'Portal', 'AspectRatio', 'Direction', 'AccessibleIcon'])

/** Why a component's source takes keyboard focus, as a phrase for a gate message, or null. `source`
 *  is every non-test, non-docs file of its folder joined; `focusableExports` is the exported names
 *  of components already known to take focus, so composing a Button counts as rendering one. A
 *  slot the caller fills (`children`, `actions`) does not count: its focus is the caller's. */
export function focusableReason(source, focusableExports = new Set()) {
  const element = source.match(/<(button|input|textarea|select|summary|a)[\s>/]/)
  if (element) return `renders <${element[1]}>`
  if (/\btabIndex=(?!\{-1\})/.test(source)) return 'sets a tabIndex other than -1'
  if (/\bcontentEditable\b/.test(source)) return 'renders contentEditable'
  for (const match of source.matchAll(/import\s*\{([^}]*)\}\s*from\s*'radix-ui'/g)) {
    const primitives = match[1].split(',').map(part => part.trim().split(/\s+as\s+/)[0]).filter(Boolean)
    const live = primitives.find(name => !RADIX_INERT.has(name))
    if (live) return `uses Radix ${live}, which takes focus`
  }
  for (const match of source.matchAll(/<([A-Z]\w*)[\s>/]/g)) {
    if (focusableExports.has(match[1])) return `renders <${match[1]}>, which takes focus`
  }
  return null
}

/** The exported component names in a source, for `focusableReason` on the components that compose it. */
export const exportedComponents = source =>
  [...source.matchAll(/^export\s+(?:const|function)\s+([A-Z]\w*)/gm)].map(match => match[1])

/** Every folder's focus reason, as `{ [slug]: reason | null }`, composing to a fixed point: a
 *  component that renders a focusable one of this system takes focus too. `folders` is
 *  `[{ slug, source }]`. */
export function focusableBySlug(folders) {
  const reasons = Object.fromEntries(folders.map(folder => [folder.slug, focusableReason(folder.source)]))
  let changed = true
  while (changed) {
    changed = false
    const exports = new Set(folders.filter(folder => reasons[folder.slug]).flatMap(folder => exportedComponents(folder.source)))
    for (const folder of folders) {
      if (reasons[folder.slug]) continue
      const reason = focusableReason(folder.source, exports)
      if (reason) {
        reasons[folder.slug] = reason
        changed = true
      }
    }
  }
  return reasons
}

/** The keyboard as markdown under `## Keyboard`: the intro and a table of key and result, or the
 *  none sentence with its reason. */
export function keyboardLines(keyboard) {
  if (!Array.isArray(keyboard)) return [`${NO_KEYBOARD_INTRO} ${keyboard.none}`]
  return [
    KEYBOARD_INTRO,
    '',
    '| Key | What happens |',
    '|---|---|',
    ...keyboard.map(row => `| \`${row.key}\` | ${row.does.replace(/\|/g, '\\|')} |`),
  ]
}

/** The keyboard as one line per key, for a tool answer or a compact bundle: `- Enter: ...`. */
export function keyboardList(keyboard) {
  if (!Array.isArray(keyboard)) return [`- ${NO_KEYBOARD_INTRO} ${keyboard.none}`]
  return keyboard.map(row => `- ${row.key}: ${row.does}`)
}

/** The intro under `## Keyboard`, on every page that has a key table. */
export const KEYBOARD_INTRO =
  'Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.'

/** What a page says under `## Keyboard` for a component that takes no keyboard input. */
export const NO_KEYBOARD_INTRO = 'Takes no keyboard input.'
