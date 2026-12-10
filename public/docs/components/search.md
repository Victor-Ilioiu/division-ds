# Search

> A search field inside a search landmark (a region of the page that screen readers can jump straight to). Enter submits, Escape clears, and a one-key shortcut can move focus to it from anywhere on the page.

- **Other names:** Search field, Search bar, Search input
- Molecule. Source: `src/components/molecules/search/Search.tsx`
- Rendered docs page: `/components/search`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · Searching the content of the page that shows the results, inside a search landmark.
- **SHOULD NOT** · Suggestions as the person types, or jumping to an action. Use [CommandPalette](command-palette.md) instead when the person jumps to a page or an action from anywhere in the app.
- **SHOULD NOT** · Text in a form that is not a query. Use [Input](input.md) instead when the text is a value the form saves, not a query.

## Import

```tsx
import { Search } from 'src/components/molecules/search/Search'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` |  | Required. The name screen readers use for the field, and for the search landmark. |
| `value` | `string` |  | The value, when your page holds it (controlled). |
| `defaultValue` | `string` | `''` | Starting value when the component holds it itself (uncontrolled). |
| `onValueChange` | `(value: string) => void` |  | Called whenever the value changes, clearing included. |
| `onSearch` | `(query: string) => void` |  | Called on Enter with the value, spaces trimmed from both ends. It isn't called for an empty query. |
| `placeholder` | `string` | `'Search'` |  |
| `shortcut` | `string` |  | One printable key, for example "/". It moves focus to the field from anywhere on the page, except while someone is typing in another text field. While the field is empty, it shows as a Kbd hint. |
| `inputSize` | `'sm' \| 'md' \| 'lg'` | `'md'` |  |
| `className` | `string` |  | Combined with the root classes. Where Tailwind utility classes clash, the later one wins. |
| `ref` | `Ref<HTMLInputElement>` |  | Passed through to the input element. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `inputSize`

The field height, passed to the Input inside, so the search lines up with other controls in a row.

| Value | Meaning | Use when |
|---|---|---|
| `md` (default) | 40px tall with 14px text: the everyday height. | Forms, dialogs and most page content. |
| `sm` | 32px tall with 12px text: the compact height. | Filter bars, toolbars, table rows and other dense layouts. |
| `lg` | 48px tall with 16px text: the prominent height. | A single main task on a sparse page, like a sign-in form or a hero search. |

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves to the search field, then to the Clear search button, which is there only while the field has text. With the field empty, the field is the one stop. |
| `Enter` | In the field, runs onSearch with the query, spaces trimmed; a blank query sends nothing. Focus stays in the field. On the Clear search button, empties the field and moves focus back into it. |
| `Space` | On the Clear search button, empties the field when the key is released and moves focus back into it. In the field it types a space. |
| `Escape` | In the field with text in it, empties the field; focus stays in the field. With the field already empty, nothing happens. |
| `/` | With shortcut set to /, moves focus to the field from anywhere on the page, unless focus is in a text field, text area, select or editable text, where the key types as usual; Ctrl, Alt or Meta (Cmd on a Mac) with it does nothing here. Whichever key the shortcut prop names works the same way, and without shortcut no key does. |

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Default

```tsx
<div className="max-w-xs w-full">
  <Search label="Search the catalogue" />
</div>
```

### With a shortcut

```tsx
<div className="max-w-xs w-full">
  <Search label="Search the manifest" shortcut="/" />
  <p className="font-body text-xs text-[var(--color-text-secondary)] mt-3">
    Press / anywhere on this page to focus it.
  </p>
</div>
```

### Submitting

```tsx
function SubmittingExample() {
  const [result, setResult] = useState<string | null>(null)

  return (
    <div className="max-w-xs w-full">
      <Search label="Search the depot list" onSearch={query => setResult(query)} />
      <p className="font-body text-xs text-[var(--color-text-secondary)] mt-3">
        {result ? `Searched for: ${result}` : 'Press Enter to search.'}
      </p>
    </div>
  )
}

<SubmittingExample />
```

### Sizes

```tsx
<div className="max-w-xs w-full">
  <Search label="Search, small" placeholder="Small" inputSize="sm" />
</div>
<div className="max-w-xs w-full">
  <Search label="Search, medium" placeholder="Medium" inputSize="md" />
</div>
<div className="max-w-xs w-full">
  <Search label="Search, large" placeholder="Large" inputSize="lg" />
</div>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Pick a shortcut that isn't a letter people type in forms; '/' is the usual one. (search#non-letter-shortcut)
- **SHOULD** · Name what's being searched: 'Search the catalogue', not 'Search'. (search#name-the-scope)
- **SHOULD** · Keep results on the page that owns the search, not in a popup under the field. (search#results-on-page)
- **SHOULD NOT** · Add suggestions that appear as you type, because that's the command palette's job and it has a listbox built for it. (search#no-type-ahead-suggestions)
- **SHOULD NOT** · Search on every keystroke without saying so, because results that shift while someone types are hard to follow with a screen reader. (search#no-silent-live-search)
- **MUST NOT** · Put two search landmarks on one page without giving them different labels. (search#no-unlabelled-second-landmark)

## Anatomy

- **Landmark**: A form with role=search, named by label, so people using a screen reader can jump to it.
- **Icon**: Decoration only. It's aria-hidden, so screen readers skip it.
- **Field**: An Input of type search. The browser's own clear button is hidden, because you can't reach it with the keyboard.
- **Clear button**: Only shows while there's text. It puts focus back in the field.
- **Shortcut hint**: A Kbd (the keyboard-key badge), aria-hidden, and only shown while the field is empty. Screen readers get the shortcut from aria-keyshortcuts on the field instead.
