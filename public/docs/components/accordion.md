# Accordion

> Sections that open and close in place, each under its own heading. You can allow one open at a time or several, and draw them as plain rows split by thin lines or as a panel per section.

- **Other names:** Collapsible, Disclosure, Expander
- Molecule. Source: `src/components/molecules/accordion/Accordion.tsx`
- Rendered docs page: `/components/accordion`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · Sections people scan by heading and open one or two of, such as frequently asked questions, grouped settings or long specifications.
- **SHOULD NOT** · Steps in a sequence. Use [Stepper](stepper.md) instead when the sections are steps taken in order.
- **SHOULD NOT** · Equal views of the same thing. Use [Tabs](tabs.md) instead when one section shows at a time and each matters as much as the others.

## Import

```tsx
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from 'src/components/molecules/accordion/Accordion'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `type` | `'single' \| 'multiple'` |  | Required on the root. single: opening one section closes the other. multiple: any number can be open. |
| `collapsible` | `boolean` | `false` | single mode only. Lets the open section be closed again by its own trigger. You'll want it almost always. |
| `variant` | `'plain' \| 'boxed'` | `'plain'` | plain: thin separator lines, for a long run of questions. boxed: a panel per section, for a few sections that each stand alone. |
| `value (Root)` | `string \| string[]` |  | The open section when the page controls it: a string in single mode, an array in multiple mode. |
| `defaultValue` | `string \| string[]` |  | The section or sections open at first, when the accordion keeps track itself (uncontrolled). Set on the root. |
| `onValueChange` | `(value: string \| string[]) => void` |  | Called when a section opens or closes (on the root). The argument has the same shape as type. |
| `value (Item)` | `string` |  | Required. The section’s own value. |
| `disabled (Item)` | `boolean` | `false` | The section can't be opened or closed. |
| `level (Trigger)` | `2 \| 3 \| 4 \| 5 \| 6` | `3` | The level of the heading the trigger sits in. Pick one below the heading the accordion appears under. |
| `forceMount (Content)` | `true` |  | Keeps a closed panel in the page's code (the DOM, the browser's live model of the page), so the browser's find-in-page search can reach its content. It then skips the closing animation. |
| `className` | `string` |  | Merged with each part’s classes. On AccordionContent it goes on the inner padded box, not the animated clipping box around it. |
| `ref` | `Ref<HTMLElement>` |  | Passed through to the DOM element. Every part has one; the trigger’s is the button. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `variant`

How the sections are drawn. Set once on the root; the items, triggers and panels follow it.

| Value | Meaning | Use when |
|---|---|---|
| `plain` (default) | Hairlines between the sections and nothing else, with no surface of its own. | A long run of questions on a page that already has its own surface, like an FAQ. |
| `boxed` | Every section on its own raised panel with a cut corner, with a gap between the panels. | A few sections that each stand alone, such as settings groups. |

### `level` on `AccordionTrigger`

Which heading element wraps the trigger button. The look stays the same; pick the level one below the heading the accordion sits under.

| Value | Meaning | Use when |
|---|---|---|
| `3` (default) | Renders an h3 element, so the outline a screen reader lists puts it at level 3. | It sits inside a section that has an h2. |
| `2` | Renders an h2 element, so the outline a screen reader lists puts it at level 2. | It sits directly under the page title. |
| `4` | Renders an h4 element, so the outline a screen reader lists puts it at level 4. | It sits inside a subsection that has an h3. |
| `5` | Renders an h5 element, so the outline a screen reader lists puts it at level 5. | It sits inside a part that has an h4. |
| `6` | Renders an h6 element, so the outline a screen reader lists puts it at level 6. | It sits inside a part that has an h5. |

## States

Conditions the component is in, set from what is happening rather than chosen for looks.

- `disabled` on `AccordionItem` (boolean): The section can not be opened or closed, and its trigger text turns to the disabled colour.

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves focus to each section's trigger in page order. From a trigger whose section is open, Tab goes into that section's content first, then on to the next trigger. Disabled triggers and the content of closed sections are skipped. |
| `Enter` | Opens the focused section, or closes it if it is open, as the key goes down; focus stays on the trigger. In single mode, opening one section closes the one that was open, and without collapsible the open section cannot be closed this way. |
| `Space` | Opens or closes the focused section the same way as Enter, but when the key is released. Focus stays on the trigger. |
| `ArrowDown` | With focus on a trigger, moves focus to the next trigger, skipping disabled ones. From the last trigger it wraps to the first. No section opens or changes. |
| `ArrowUp` | With focus on a trigger, moves focus to the previous trigger, skipping disabled ones. From the first trigger it wraps to the last. |
| `Home` | With focus on a trigger, moves focus to the first trigger that is not disabled. |
| `End` | With focus on a trigger, moves focus to the last trigger that is not disabled. |

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
export type AccordionVariant = 'plain' | 'boxed'
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Frequently asked questions (FAQ): plain style, one answer open at a time, and the open one can be closed again

```tsx
<div className="w-full max-w-lg">
  <Accordion type="single" collapsible>
    <AccordionItem value="shipping">
      <AccordionTrigger>How long does shipping take?</AccordionTrigger>
      <AccordionContent>
        Two to four working days inside the EU. Every parcel leaves the depot with a tracking
        number, sent to you by email the same day.
      </AccordionContent>
    </AccordionItem>
    <AccordionItem value="returns">
      <AccordionTrigger>Can I return a replica?</AccordionTrigger>
      <AccordionContent>
        Within 30 days, unfired and in its original box. Open a return from your order page and
        print the label.
      </AccordionContent>
    </AccordionItem>
    <AccordionItem value="age">
      <AccordionTrigger>Do I need to prove my age?</AccordionTrigger>
      <AccordionContent>
        Yes, once. We check an ID document at the first order of a replica; accessories need no
        check.
      </AccordionContent>
    </AccordionItem>
    <AccordionItem value="custom" disabled>
      <AccordionTrigger>Custom builds (paused)</AccordionTrigger>
      <AccordionContent>The workshop takes no new builds this season.</AccordionContent>
    </AccordionItem>
  </Accordion>
</div>
```

### Settings sections: boxed style, several open at once, and each section header is a level-2 heading (h2)

```tsx
function SettingRow({ id, label, defaultChecked }: { id: string; label: string; defaultChecked?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-4 py-2">
      <label htmlFor={id} className="text-sm text-[var(--color-text-primary)]">
        {label}
      </label>
      <Switch id={id} defaultChecked={defaultChecked} />
    </div>
  )
}

<div className="w-full max-w-lg">
  <Accordion type="multiple" variant="boxed" defaultValue={['notifications']}>
    <AccordionItem value="notifications">
      <AccordionTrigger level={2}>Notifications</AccordionTrigger>
      <AccordionContent>
        <SettingRow id="acc-set-shipping" label="Shipping updates" defaultChecked />
        <SettingRow id="acc-set-restock" label="Restock alerts" />
        <SettingRow id="acc-set-news" label="Monthly newsletter" />
      </AccordionContent>
    </AccordionItem>
    <AccordionItem value="privacy">
      <AccordionTrigger level={2}>Privacy</AccordionTrigger>
      <AccordionContent>
        <SettingRow id="acc-set-profile" label="Show my squad profile" defaultChecked />
        <SettingRow id="acc-set-history" label="Keep order history" defaultChecked />
      </AccordionContent>
    </AccordionItem>
    <AccordionItem value="display">
      <AccordionTrigger level={2}>Display</AccordionTrigger>
      <AccordionContent>
        <SettingRow id="acc-set-motion" label="Reduce motion" />
      </AccordionContent>
    </AccordionItem>
  </Accordion>
</div>
```

### Controlled: the page keeps track of which sections are open

```tsx
function ControlledExample() {
  const [open, setOpen] = useState<string[]>(['battery'])
  return (
    <div className="w-full max-w-lg">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-[var(--color-text-secondary)]">
        Open: {open.length ? open.join(', ') : 'none'}
      </p>
      <Accordion type="multiple" value={open} onValueChange={setOpen}>
        <AccordionItem value="battery">
          <AccordionTrigger>Battery</AccordionTrigger>
          <AccordionContent>11.1V LiPo, 1450mAh, with a deans connector.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="hop-up">
          <AccordionTrigger>Hop-up</AccordionTrigger>
          <AccordionContent>Rotary adjustment, 60 degree bucking.</AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}

<ControlledExample />
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Set `level` on `AccordionTrigger` so the triggers nest one level below the heading they appear under, because every trigger sits inside a heading, `h3` by default. (accordion#trigger-heading-level)
  - Checked by: a person, with `skills/division-ds/commands/review.md` (the review checklist's "Headings" line, which reads the triggers as part of the outline).
- **SHOULD** · Set `collapsible` in single mode, because without it a single-mode accordion can never be fully closed again once a section is open, which surprises people. (accordion#collapsible-in-single)
- **SHOULD** · Use it for content people scan by its headings and open one or two of: an FAQ, a group of settings, long specifications. (accordion#scan-by-heading)
- **SHOULD** · Write each trigger as the question or the section name, so the closed list reads like a table of contents. (accordion#trigger-reads-as-contents)
- **SHOULD** · Use `boxed` for a few sections that each hold controls, and `plain` for a long list of text answers. (accordion#boxed-or-plain)
- **SHOULD NOT** · Hide the one thing everyone needs inside a closed section; show it. (accordion#no-hiding-essentials)
- **SHOULD NOT** · Use it for steps in a sequence, because that is `Stepper`. (accordion#no-steps)
- **SHOULD NOT** · Use it to switch between equal views of the same thing, because that is `Tabs`. (accordion#no-equal-views)
- **SHOULD NOT** · Nest an accordion inside another accordion's content. (accordion#no-nested-accordion)

### Example: accordion#trigger-heading-level

MUST · Set `level` on `AccordionTrigger` so the triggers nest one level below the heading they appear under, because every trigger sits inside a heading, `h3` by default.

Wrong:

```tsx
<AccordionTrigger>Shipping</AccordionTrigger> // under an h3 section title
```

Right:

```tsx
<AccordionTrigger level={4}>Shipping</AccordionTrigger>
```

### Example: accordion#collapsible-in-single

SHOULD · Set `collapsible` in single mode, because without it a single-mode accordion can never be fully closed again once a section is open, which surprises people.

Wrong:

```tsx
<Accordion type="single">
```

Right:

```tsx
<Accordion type="single" collapsible>
```

## Anatomy

- **Accordion**: The root. It holds which sections are open and the variant, and every part below reads both.
- **AccordionItem**: One section. plain: a thin line under it. boxed: its own raised panel with the cut corner. The panel is drawn on a backing layer marked aria-hidden (hidden from screen readers), so the item itself is never clipped.
- **AccordionTrigger**: A button inside a heading of the level you choose. It uses the display typeface, has a chevron that turns half a revolution when the section is open, and is underlined on hover.
- **AccordionContent**: A region labelled by its trigger, in secondary text. It grows open over the base duration and shrinks shut faster (M7). When someone has asked their device for reduced motion, it snaps open and shut instead.
