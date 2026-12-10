# AvatarGroup

> Overlapping avatars (small profile pictures) with a “+N” for the rest. It’s a list named by its count, so a screen reader hears “6 members” and then each person. The people behind the “+N” are named in words, never only counted.

- **Other names:** Avatar stack, Facepile
- Molecule. Source: `src/components/molecules/avatar-group/AvatarGroup.tsx`
- Rendered docs page: `/components/avatar-group`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · Several people in one place, with a count, such as a squad, the people on an order or who is viewing.
- **SHOULD NOT** · Picking people. Use [MultiSelect](multi-select.md) instead when the person chooses who to add rather than seeing who is there.

### Similar components

- Use [Avatar](avatar.md) instead when there is one person, next to their name.

## Import

```tsx
import { AvatarGroup } from 'src/components/molecules/avatar-group/AvatarGroup'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Requires

- With overflowTooltip, the root <TooltipProvider>. AppShell and the demo layout each include one.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `people` | `AvatarGroupPerson[]` |  | Required. Everyone in the group, in the order shown. |
| `max` | `number` | `4` | The most avatars drawn. The rest go into the +N chip. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Passed to every Avatar and to the chip. |
| `label` | `string` |  | What the group is. The count is added on the end: “Alpha squad, 6 members”. |
| `overflowTooltip` | `boolean` | `false` | Shows the hidden names in a Tooltip on the chip and lets the chip take keyboard focus. |
| `className` | `string` |  | Merged with the list classes. Later Tailwind utility classes win. |
| `ref` | `Ref<HTMLUListElement>` |  | Passed through to the list. |
| `...rest` | `Omit<HTMLAttributes<HTMLUListElement>, 'children' \| 'aria-label'>` |  | Every standard ul prop except children (the people are the content) and aria-label (label builds it, with the count). |
| `name (AvatarGroupPerson)` | `string` |  | Required. Passed to Avatar. |
| `src (AvatarGroupPerson)` | `string` |  | Optional image, passed to Avatar. |
| `status (AvatarGroupPerson)` | `'online' \| 'away' \| 'busy' \| 'offline'` |  | Optional presence (whether they’re online), passed to Avatar, which includes it in the name screen readers hear. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `size`

The size of every avatar in the stack and of the +N chip, passed to Avatar. The overlap grows with it.

| Value | Meaning | Use when |
|---|---|---|
| `md` (default) | A stack of 36px squares with cut corners: the everyday size. | A card header, a list row or a team summary. |
| `sm` | A stack of 24px squares with no cut corner, the size of one line of text. | A table cell or a dense row where a taller stack would push the row height. |
| `lg` | A stack of 48px squares with cut corners. | A page or panel header about the group itself, such as a team page. |

### On or off

Boolean props, off by default unless the props table says otherwise.

| Prop | When true | Use when |
|---|---|---|
| `overflowTooltip` | Shows the hidden names in a Tooltip on the +N chip, and makes the chip a tab stop so a keyboard user can open it. Needs the root TooltipProvider. | A sighted person needs to see who the +N stands for. Leave it off in long lists of groups, where every chip would add a tab stop. |

## States

Conditions the component is in, set from what is happening rather than chosen for looks.

- `status` on `AvatarGroupPerson`: Whether one person is around, passed to their Avatar: the same dot and the same word in the announced name. Leave it out when you do not know.
  - `online`: Active and reachable now: an ok-coloured dot.
  - `away`: Signed in but idle, so a reply may take a while: a warning-coloured dot.
  - `busy`: Present but asked not to be disturbed: a hostile-coloured dot.
  - `offline`: Not signed in, and will not see a message until later: a muted grey dot.

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | With overflowTooltip and at least one hidden person, moves focus to the +N chip, which shows the hidden names in a tooltip straight away; Tab again hides the tooltip and moves on. Otherwise nothing in the group is a stop: the avatars are pictures, not controls. |
| `Escape` | On the focused +N chip: hides the tooltip. Focus stays on the chip, and the names are still read from its hidden text. |

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
export type AvatarGroupPerson = { name: string; src?: string; status?: AvatarStatus }
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Sizes: four people shown, and the rest counted in a small chip

```tsx
const ALPHA: AvatarGroupPerson[] = [
  { name: 'Ilse Varga', status: 'online' },
  { name: 'Ravi Okonkwo', status: 'away' },
  { name: 'Mei Tanaka', status: 'busy' },
  { name: 'Sana Idrissi', status: 'online' },
  { name: 'Dana Iverson', status: 'offline' },
  { name: 'Lin Moreau', status: 'online' },
  { name: 'Tomas Reyes', status: 'offline' },
]

<div className="flex flex-col gap-4">
  <AvatarGroup people={ALPHA} size="sm" label="Alpha squad" />
  <AvatarGroup people={ALPHA} size="md" label="Alpha squad" />
  <AvatarGroup people={ALPHA} size="lg" label="Alpha squad" />
</div>
```

### Everyone fits: no chip

```tsx
const BRAVO: AvatarGroupPerson[] = [{ name: 'Noor Haddad' }, { name: 'Kai Lindqvist' }, { name: 'Ada Brennan' }]

<AvatarGroup people={BRAVO} label="Bravo squad" />
```

### The hidden names in a tooltip (press Tab to reach the chip)

```tsx
const ALPHA: AvatarGroupPerson[] = [
  { name: 'Ilse Varga', status: 'online' },
  { name: 'Ravi Okonkwo', status: 'away' },
  { name: 'Mei Tanaka', status: 'busy' },
  { name: 'Sana Idrissi', status: 'online' },
  { name: 'Dana Iverson', status: 'offline' },
  { name: 'Lin Moreau', status: 'online' },
  { name: 'Tomas Reyes', status: 'offline' },
]

<AvatarGroup people={ALPHA} max={3} label="Alpha squad" overflowTooltip />
```

### In a row, beside the words it summarises

```tsx
const ALPHA: AvatarGroupPerson[] = [
  { name: 'Ilse Varga', status: 'online' },
  { name: 'Ravi Okonkwo', status: 'away' },
  { name: 'Mei Tanaka', status: 'busy' },
  { name: 'Sana Idrissi', status: 'online' },
  { name: 'Dana Iverson', status: 'offline' },
  { name: 'Lin Moreau', status: 'online' },
  { name: 'Tomas Reyes', status: 'offline' },
]

<div className="flex items-center gap-3">
  <AvatarGroup people={ALPHA} max={3} size="sm" label="Watching this replica" />
  <p className="text-sm text-[var(--color-text-secondary)]">7 people are watching this replica</p>
</div>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **SHOULD** · Give it a `label` that says who the people are: a squad, the people on an order, who’s viewing. (avatar-group#label-says-who)
- **SHOULD** · Keep `max` at four or fewer in dense rows, because the chip covers the rest. (avatar-group#max-four-in-dense-rows)
- **SHOULD** · Put the full list somewhere people can reach (a dialog, a roster page) when they need to act on it. (avatar-group#full-list-reachable)
- **SHOULD NOT** · Build the stack by hand, because a hand-built stack has no count, no thin outline between the faces, and no words for the people a +N leaves out. (avatar-group#no-hand-built-stack)
- **SHOULD NOT** · Use it as a control; to pick people use `MultiSelect`, and to open the list put a `Button` next to it. (avatar-group#no-group-as-control)
- **SHOULD NOT** · Set `overflowTooltip` on every row of a long table, because each chip becomes a Tab stop. (avatar-group#no-overflow-tooltip-in-long-tables)
- **MUST NOT** · Pass `aria-label`, because the `label` plus the count is the name. (avatar-group#no-aria-label)
  - Checked by: the type checker, on `src/components/molecules/avatar-group/AvatarGroup.tsx` (TypeScript rejects it: `aria-label` is typed `never` on the props); then lint rule `scripts/lib/props-validator.mjs` (`unknown-prop` in `division-ds check` and `validate_code`: `<AvatarGroup aria-label>`, for plain JavaScript).

### Example: avatar-group#no-hand-built-stack

SHOULD NOT · Build the stack by hand, because a hand-built stack has no count, no thin outline between the faces, and no words for the people a +N leaves out.

Wrong:

```tsx
<div className="flex -space-x-2">{people.map(p => <Avatar name={p.name} />)}</div>
```

Right:

```tsx
<AvatarGroup people={people} label="Alpha squad" />
```

## Anatomy

- **List**: A ul (a bulleted list element) named “<label>, N members”, or just “N members” when there’s no label.
- **Item**: One Avatar in a 2px (two pixel) frame in surface.base, cut to the same corner. Each one slides a quarter of its width under the one before.
- **+N chip**: Shaped like an avatar, in monospaced text in text.secondary. The “+2” is aria-hidden (screen readers skip it), and hidden text reading “and 2 more: …” names the people it stands for.
- **Tooltip**: Optional. Shows the hidden names on hover and on keyboard focus. The chip then becomes a Tab stop, with its focus ring drawn on an outer box that isn’t clipped.
