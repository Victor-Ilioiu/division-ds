# Kbd

> A small keycap that shows a key's name. Making shortcuts easy to find was one of the motifs from the G1 mood board (the project's first approval step) worth keeping: if a surface has a shortcut, the surface says so.

- **Other names:** Keycap, Keyboard key
- Atom. Source: `src/components/atoms/kbd/Kbd.tsx`
- Rendered docs page: `/components/kbd`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · A keyboard shortcut next to the action it triggers, with one Kbd per key.
- **SHOULD** · A key named in help text, such as "Press Esc to close".
- **SHOULD NOT** · A list of every shortcut in the app. Use [ShortcutList](shortcut-list.md) instead when the shortcuts are the content, in a help overlay or on a settings page.
- **SHOULD NOT** · Code or a command someone will copy. Use [CodeBlock](code-block.md) instead when the text is code or a command, not a key to press.

## Import

```tsx
import { Kbd } from 'src/components/atoms/kbd/Kbd'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` |  | The key's name, for example "Esc" or "⌘". |
| `size` | `'md' \| 'sm'` | `'md'` | md is 24px tall, for a cap beside text or in a menu row. sm is 20px tall, for a cap inside a 32px control: a small Button or a search field. |
| `cut` | `boolean` | `false` | Cuts the bottom-right corner (5px at sm, 8px at md) so the cap nests in the corner of a bevelled control, its diagonal parallel to the control's. Only for a cap inside such a control. |
| `className` | `string` |  | Merged with the component's classes. When Tailwind utility classes clash, the later one wins. |
| `ref` | `Ref<HTMLElement>` |  | Passed through to the kbd element. |
| `...rest` | `HTMLAttributes<HTMLElement>` |  | Every native attribute, passed onto the kbd element, such as a title, or an aria-label for a symbol key (aria-label is the name screen readers read out). |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `size`

How tall the keycap is, which decides where it fits: beside text or inside a control.

| Value | Meaning | Use when |
|---|---|---|
| `md` (default) | 24px tall: a keycap standing on its own. | Beside text, in a menu row or in a list of shortcuts. |
| `sm` | 20px tall, so it fits inside a 32px control with room around it. | Inside a small Button or a search field, showing the shortcut that opens it. |

### On or off

Boolean props, off by default unless the props table says otherwise.

| Prop | When true | Use when |
|---|---|---|
| `cut` | Cuts the bottom-right corner (5px at sm, 8px at md), with the border following the diagonal. | The keycap sits in the corner of a bevelled control, so its cut runs parallel to the control's. Never on a keycap in text. |

## Keyboard

Takes no keyboard input. Not focusable: it names a key for a shortcut that the surface around it handles.

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Single keys

```tsx
<Kbd>Esc</Kbd>
<Kbd>Tab</Kbd>
<Kbd>Enter</Kbd>
<Kbd>Space</Kbd>
<Kbd>/</Kbd>
```

### A chord: one cap per key

```tsx
<span className="flex items-center gap-1">
  <Kbd>Ctrl</Kbd>
  <span className="text-[var(--color-text-muted)] text-sm">+</span>
  <Kbd>K</Kbd>
</span>
<span className="text-sm text-[var(--color-text-secondary)]">Open the command palette</span>
```

### Sizes

```tsx
<Kbd>Esc</Kbd>
<Kbd size="sm">Esc</Kbd>
```

### Small and cut, inside a small button

```tsx
<Button variant="secondary" size="sm" iconStart={<Search />} aria-keyshortcuts="Control+K">
  Search
  <Kbd aria-hidden="true" size="sm" cut className="-mr-1.5 ml-2 -translate-y-[var(--cap-shift,0px)]">
    Ctrl K
  </Kbd>
</Button>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **SHOULD** · Use one `Kbd` per physical key, and put them side by side for a chord (keys pressed together) rather than a whole chord such as ‘Ctrl+K’ in one cap. (kbd#one-kbd-per-key)
- **SHOULD** · Put it next to the action it triggers, in the same row or the same tooltip. (kbd#next-to-its-action)
- **SHOULD** · Write the key name the way the keyboard prints it. (kbd#key-name-as-printed)
- **SHOULD** · Use `size="sm"` inside a 32px control; inside a bevelled one (a `Button`), add `cut` and place the cap at the end, near the cut corner. (kbd#fit-the-control)
- **SHOULD NOT** · Set `cut` on a cap that stands alone in text or a menu row, because the cut answers a bevelled corner around it and without one the cap reads as a button. (kbd#no-cut-when-standalone)
- **MUST NOT** · Use `Kbd` for anything that is not a key, such as a badge. (kbd#no-kbd-for-non-keys)

## Anatomy

- **kbd element**: The HTML element made for keys. Screen readers announce it as keyboard input.
- **Hairline border**: A one-pixel border in border.hairline-strong. Square corners by default; with cut, the bottom-right corner is cut at 45 degrees and the border follows the diagonal.
- **Mono legend**: JetBrains Mono, uppercase, 11px (pixels): the tertiary type role, at both sizes.
