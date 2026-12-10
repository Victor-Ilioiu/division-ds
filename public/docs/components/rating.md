# Rating

> A score out of five, either shown or collected. The display is one image that a screen reader reads as one sentence. The input is a radio group, because picking a rating means picking one value.

- **Other names:** Star rating, Stars
- Molecule. Source: `src/components/molecules/rating/Rating.tsx`
- Rendered docs page: `/components/rating`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · Showing or collecting a score out of five, such as a product review.
- **SHOULD NOT** · Anything that is not a rating, such as a difficulty grade.

## Import

```tsx
import { Rating, RatingInput } from 'src/components/molecules/rating/Rating'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `value (Rating)` | `number` |  | From 0 up to max, rounded to the nearest half for both the drawing and what screen readers say. |
| `max (Rating)` | `number` | `5` | Number of stars. |
| `label (Rating)` | `string` |  | What is being rated, read out as "<label> rated 4.5 out of 5". |
| `showValue (Rating)` | `boolean` | `false` | Prints the rounded value beside the stars, aria-hidden. |
| `size (Rating)` | `'sm' \| 'md'` | `'md'` | Star size. |
| `className (Rating)` | `string` |  | Combined with the root classes. Where Tailwind utility classes clash, the later one wins. |
| `ref (Rating)` | `Ref<HTMLSpanElement>` |  | Passed through to the root span. |
| `label (RatingInput)` | `string` |  | Required. The radiogroup's name, for example "Rate the Prism holo sight". |
| `value (RatingInput)` | `number` |  | The selected value, when your page holds it (controlled). |
| `defaultValue (RatingInput)` | `number` |  | Starting value when the component holds it itself (uncontrolled). |
| `onValueChange (RatingInput)` | `(value: number) => void` |  | Fires when a star is picked by click or arrow key. |
| `max (RatingInput)` | `number` | `5` | Number of stars. |
| `disabled (RatingInput)` | `boolean` |  | Disables every star. |
| `className (RatingInput)` | `string` |  | Combined with the root classes. |
| `ref (RatingInput)` | `Ref<HTMLDivElement>` |  | Passed through to the Radix radiogroup root. It's built straight on that, not on the Radio atom: see the anatomy row above. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `size`

How big the stars of the display are. RatingInput has one size.

| Value | Meaning | Use when |
|---|---|---|
| `md` (default) | 20px stars, the same as the stars in RatingInput. | The rating stands on its own, like on a product page or in a review. |
| `sm` | 14px stars, a smaller footprint that sits on one line with body text. | Beside a price or a product name, where 20px stars would outweigh the text. |

### On or off

Boolean props, off by default unless the props table says otherwise.

| Prop | When true | Use when |
|---|---|---|
| `showValue` | Prints the rounded number beside the stars in small mono text. Screen readers skip it, since the name already says it. | People compare scores across items, where a number reads faster than counting half stars. |

## States

Conditions the component is in, set from what is happening rather than chosen for looks.

- `disabled` on `RatingInput` (boolean): Turned off: no star can be picked, and assistive tech says the group is unavailable. Say why in text nearby.

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | On RatingInput, moves into the stars as one stop, landing on the chosen star, or on the first star when none is chosen; the next Tab leaves the group. A disabled RatingInput is skipped. The read-only Rating is never a stop. |
| `Shift+Tab` | Leaves the stars in one step, back to the control before them, from whichever star has focus. |
| `ArrowLeft` | Moves focus one star down and chooses it, so the rating drops by one. From the first star it wraps to the last. |
| `ArrowRight` | Moves focus one star up and chooses it, so the rating rises by one. From the last star it wraps to the first. |
| `ArrowUp` | The same as ArrowLeft: focus moves one star down and chooses it, wrapping from the first star to the last. |
| `ArrowDown` | The same as ArrowRight: focus moves one star up and chooses it, wrapping from the last star to the first. |
| `Home` | Moves focus to the first star without choosing it; press Space to choose it. |
| `End` | Moves focus to the last star without choosing it; press Space to choose it. |
| `Space` | Chooses the star that has focus, setting the rating to its number. Focus stays on it. |
| `Enter` | Does nothing on a star, as in any radio group: choose with Space or the arrow keys. |

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Display

```tsx
<div className="flex flex-col gap-3">
  <Rating value={4.5} label="Prism holo sight" showValue />
  <Rating value={3} label="Bump helmet" showValue />
  <Rating value={5} label="Field goggles" showValue />
  <Rating value={0.5} label="Dummy radio" showValue />
</div>
```

### Small, beside a price

```tsx
<div className="flex items-center gap-2">
  <span className="font-display font-semibold">€128</span>
  <Rating value={4} size="sm" label="Prism holo sight" />
</div>
```

### Input

```tsx
function LiveInput() {
  const [value, setValue] = useState(4)
  return (
    <div className="flex items-center gap-3">
      <RatingInput label="Rate the Prism holo sight" value={value} onValueChange={setValue} />
      <span className="font-mono text-xs text-[var(--color-text-secondary)]">
        You rated it {value} {value === 1 ? 'star' : 'stars'}
      </span>
    </div>
  )
}

<LiveInput />
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Name what is rated in the display's `label` when the surrounding page doesn't. (rating#name-what-is-rated)
- **SHOULD** · Show the number of reviews next to the stars: "4.5 (212)". (rating#show-review-count)
- **SHOULD** · Label an input with the action: "Rate the Prism holo sight". (rating#input-label-is-the-action)
- **SHOULD NOT** · Use more than five stars. (rating#no-more-than-five-stars)
- **SHOULD NOT** · Use stars for anything that isn't a rating, such as a difficulty grade. (rating#no-stars-for-non-ratings)
- **MUST NOT** · Let hovering over a star select anything. (rating#no-select-on-hover)
  - Checked by: test `src/components/molecules/rating/Rating.test.tsx` ("previews on hover without filling or selecting" fails if hovering a star in `RatingInput` changes the value; a star input built by hand is not covered).

## Anatomy

- **Rating**: Has role=img and the name "4.5 out of 5", so a screen reader treats it as one picture. The stars are aria-hidden (screen readers skip them).
- **Star**: Full, half or empty. Filled ones use the signal colour; empty ones are a border.selection outline.
- **Value**: An optional printed number. It's aria-hidden because the name already says it.
- **RatingInput**: A radiogroup named by label, built straight on Radix RadioGroup (Radix is the library of unstyled, accessible building blocks this system uses) instead of the Radio atom. Radio draws a 20px (pixel) square box with a filled inner square to show it's selected, and a star can't be drawn inside a square without either cropping it or leaving the box empty around it.
- **Star option**: A 28px radio named "3 stars".
