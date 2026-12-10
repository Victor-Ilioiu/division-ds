# Tag

> A removable chip for filters and selections. Its dismiss button is named after the thing it removes, so a row of them doesn't sound like six identical 'Remove' buttons to a screen reader.

- **Other names:** Filter chip, Removable chip
- Atom. Source: `src/components/atoms/tag/Tag.tsx`
- Rendered docs page: `/components/tag`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · A removable chip, such as an active filter or a selected value.
- **SHOULD NOT** · A status. Use [Badge](badge.md) instead when the chip shows a state and cannot be removed.

### Similar components

- Use [StatusChip](status-chip.md) instead when the chip is one short state word in a dense row and cannot be removed.

## Import

```tsx
import { Tag } from 'src/components/atoms/tag/Tag'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `string` |  | The tag text. Required. |
| `onDismiss` | `() => void` |  | Adds the dismiss button. It runs once the tag has faded out, not on the click. Remove the tag from your list here, and the tags after it slide into its place (M7, a motion token). With reduced motion turned on, it runs at once. |
| `dismissLabel` | `(text: string) => string` | `t => `Remove ${t}`` | Replaces the built dismiss name, for example with another verb or another language. |
| `className` | `string` |  | Merged with the component's classes. Later Tailwind utilities (the small styling classes this system uses) win. |
| `ref` | `Ref<HTMLSpanElement>` |  | Forwarded to the span element. |
| `...rest` | `Omit<HTMLAttributes<HTMLSpanElement>, 'children'>` |  | Every native span attribute except children, spread onto the root span. |

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves focus to the dismiss button, the tag’s only stop, when onDismiss is given. Without it the tag is plain text and not a stop. |
| `Enter` | Presses the dismiss button as the key goes down: the tag fades out, then onDismiss runs. The Tag does not move focus itself, so onDismiss has to put it on the next tag, or on the container when the row is empty; otherwise focus falls to the page body. |
| `Space` | Presses the dismiss button when the key is released, with the same result as Enter: the tag fades out, onDismiss runs, and onDismiss has to move focus to the next tag or the container. |

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Static tags

```tsx
<Tag>Holo sight</Tag>
<Tag>Spare magazine</Tag>
<Tag>Speed loader</Tag>
```

### Removable

```tsx
const FIELD_KIT = ['Holo sight', 'Spare magazine', 'Speed loader', 'Field goggles']

function RemovableExample() {
  const [tags, setTags] = useState(FIELD_KIT)

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        {tags.length === 0 ? (
          <span className="text-sm text-[var(--color-text-secondary)]">No filters applied.</span>
        ) : (
          tags.map(tag => (
            <Tag key={tag} onDismiss={() => setTags(current => current.filter(t => t !== tag))}>
              {tag}
            </Tag>
          ))
        )}
      </div>
      {/* The Button atom, not a bare <button>: a hand-rolled one here had no system focus ring
          at all, only the UA default. `ghost` is the existing variant for a text-weight action. */}
      <Button variant="ghost" size="sm" wrapperClassName="self-start" onClick={() => setTags(FIELD_KIT)}>
        Reset
      </Button>
    </div>
  )
}

<RemovableExample />
```

### Long text

```tsx
<Tag onDismiss={() => {}}>Stick battery 11.1 V, 1300 mAh, lithium polymer</Tag>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Move focus somewhere sensible after a dismissal, to the next tag or to the container if the row is now empty. (tag#focus-after-dismiss)
  - Checked by: a person, with `skills/division-ds/commands/review.md` (the review checklist's "Focus" line (a button that removes its own item moves focus to the next one)).
- **SHOULD** · Keep the text short enough to read as a chip. (tag#short-text)
- **SHOULD** · Override `dismissLabel` when ‘Remove’ is the wrong verb, for example ‘Clear filter’. (tag#dismiss-label-verb)
- **SHOULD NOT** · Make the whole chip clickable as well as its dismiss button, because two targets in one chip leave people guessing. (tag#no-clickable-chip)
- **SHOULD NOT** · Use a `Tag` for a status, which is a `Badge`. (tag#no-tag-for-status)
- **MUST NOT** · Shrink the dismiss button below 24×24 pixels. (tag#no-small-dismiss)
- **MUST NOT** · Move the bevel from the backing layer onto the chip, because `clip-path` on the chip would clip the dismiss button's focus ring off the corner it sits in. (tag#no-bevel-on-chip)

## Anatomy

- **Chip**: 28px (pixels) tall. The cut corner, the border.hairline-strong edge and the sunken fill sit on a backing layer, not on the chip itself. That layer is aria-hidden, a setting that hides it from screen readers.
- **Text**: Required, and a plain string, because the dismiss name is built from it.
- **Dismiss button**: A ghost IconButton at 24×24. That's the minimum target size in WCAG 2.2 (the Web Content Accessibility Guidelines, the public rulebook for making websites usable by people with disabilities). It only appears when onDismiss is given.
