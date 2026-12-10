# Link

> A link inside text. It's underlined, because in a paragraph colour alone isn't enough to show that something is a link.

- **Other names:** Anchor, Hyperlink
- Atom. Source: `src/components/atoms/link/Link.tsx`
- Rendered docs page: `/components/link`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · Text that takes the person somewhere: another page, a section or another site.
- **SHOULD** · A link inside running text, such as a sentence of help.
- **SHOULD NOT** · Something that does an action on this page, such as Save. Use [Button](button.md) instead when activating it does something here rather than going somewhere; its `link` variant keeps the look inside running text.
- **SHOULD NOT** · A control that is only an icon and acts on this page. Use [IconButton](icon-button.md) instead when the control is only an icon and does something on this page.

## Import

```tsx
import { Link, linkVariants } from 'src/components/atoms/link/Link'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `tone` | `'signal' \| 'quiet' \| 'neutral'` | `'signal'` | Which colour treatment to use. neutral is primary text with no underline until hover or keyboard focus, for a clickable title in a list or on a card, where it is clear from position that the title is a link. Keep signal for links inside running text. |
| `external` | `boolean` | `false` | Opens the link in a new tab. It adds target="_blank", the rel hardening (attributes that stop the new page reaching back into yours), a trailing icon and the hidden "(opens in a new tab)" warning. Using it together with target or rel is a type error, so it can't fail silently. external already sets those values, so those props are removed from the type instead of being quietly overwritten while the page runs. |
| `href` | `string` |  | Where the link goes. |
| `className` | `string` |  | Merged with the component classes. If two clash, the later Tailwind utility wins (Tailwind is the CSS framework this system styles with). |
| `ref` | `Ref<HTMLAnchorElement>` |  | Passed through to the anchor element. |
| `...rest` | `AnchorHTMLAttributes<HTMLAnchorElement>` |  | Every native anchor prop. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `tone`

The colour and underline treatment.

| Value | Meaning | Use when |
|---|---|---|
| `signal` (default) | Orange signal text, underlined, with a thicker underline on hover. | Links inside running text, where the underline and colour are what mark them out. |
| `quiet` | Secondary text, underlined, that turns primary on hover. | Dense lists where every row is a link anyway, and orange on each would be loud. |
| `neutral` | Primary text with no underline until hover or keyboard focus. | A clickable title in a list or on a card, where its position already says it is a link. |

### On or off

Boolean props, off by default unless the props table says otherwise.

| Prop | When true | Use when |
|---|---|---|
| `external` | Opens the link in a new tab: adds target="_blank", the rel hardening, a trailing icon and a hidden "(opens in a new tab)" for screen readers. | The link leaves the app for another site. |

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves focus to the link in page order. The focus ring (the outline that shows which element the keyboard is on) is drawn on the link itself, and nothing clips it here. A link without an href is not a stop. |
| `Enter` | Follows the href: the page navigates and focus moves to the new page. With external, the page opens in a new tab and focus goes to that tab, while this page keeps focus on the link. |
| `Space` | Scrolls the page down, as on any link, and does not follow it. Focus stays on the link. |

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
export const linkVariants = cva( …
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### In running text

```tsx
<p className="text-sm text-[var(--color-text-secondary)] max-w-md">
  Check the <Link href="/kits">field kit index</Link> before you head out, and read the{' '}
  <Link href="https://example.com" external tone="quiet">
    supplier notes
  </Link>{' '}
  if the hop-up looks off.
</p>
```

### Tones

```tsx
<Link href="/kits" tone="signal">
  Field kits
</Link>
<Link href="/kits" tone="quiet">
  Field kits
</Link>
<Link href="/kits" tone="neutral">
  Field kits
</Link>
```

### External

```tsx
<Link href="https://example.com" external>
  Supplier
</Link>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Keep the underline on links inside running text, even when a paragraph would look tidier without it. (link#underline-in-text)
- **MUST** · Set `external` on anything that leaves the app, so screen readers announce the new tab. (link#external-leaves-app)
- **SHOULD** · Put the destination in the link text: 'the field kit index', not 'click here'. (link#destination-in-text)
- **SHOULD** · Use `tone="quiet"` in dense lists where every row is a link anyway. (link#quiet-in-dense-lists)
- **MUST NOT** · Use a link for something that does an action, because that is a `Button`. (link#no-link-for-actions)
- **MUST NOT** · Open a new tab without `external`, because the rel hardening and the warning both come with it. (link#no-new-tab-without-external)
- **MUST NOT** · Pass `target` or `rel` together with `external`, because those props are removed from the type; render a plain anchor yourself if you need different values. (link#no-target-rel-with-external)
  - Checked by: the type checker, on `src/components/atoms/link/Link.tsx` (TypeScript rejects `target` or `rel` on a Link with `external`: the external props type both `never`; `division-ds check` does not catch it in plain JavaScript).

## Anatomy

- **Anchor**: The browser's own <a> element. You can focus it and use it from the keyboard without any extra work.
- **Underline**: 1px (pixel) thick, sitting 2px below the text. It gets thicker on hover in the signal tone.
- **External icon**: Hidden from screen readers with aria-hidden (an ARIA attribute, from Accessible Rich Internet Applications). It only shows when external is set.
- **Hidden warning**: ‘(opens in a new tab)’, added to the accessible name, which is what screen readers announce for the link.
