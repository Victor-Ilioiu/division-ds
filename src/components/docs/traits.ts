/** Shared trait vocabularies, and the resolver that turns a meta's `traits` into what the pages and
 *  the manifest print.
 *
 *  A vocabulary is one definition of a word several components use, so `warning` means the same
 *  thing on Badge, Alert and StatusChip, and `sm` the same height on Button, Input and Select. A
 *  meta names it (`vocabulary: 'status-tone'`) and lists only the values the component takes; a
 *  value's own `description` or `useWhen` in the meta replaces the shared one, for the rare case
 *  where the component means something narrower.
 *
 *  Loaded by `scripts/build-agent-docs.mjs` and `scripts/lib/component-props.mjs` in plain Node,
 *  and by the docs site: erasable TypeScript only, and no imports but types. */

import type { ComponentMeta, Trait } from './meta'

export type VocabularyValue = { description: string; useWhen?: string }
export type Vocabulary = {
  /** What the trait is, for a meta that leaves its own description out. */
  description: string
  /** For a boolean trait, the situation that calls for `true`. */
  useWhen?: string
  values?: Record<string, VocabularyValue>
}

/** The status tones. AGENTS.md states the same mapping in one line ("Status tones."), and a test
 *  holds the two to the same six words in the same order. */
const STATUS_TONE: Vocabulary = {
  description: 'The status shown, as a colour that always travels with a word: colour alone is not a status.',
  values: {
    ok: {
      description: 'Done or healthy: paid, delivered, passing, connected.',
      useWhen: 'A task finished, or a system is working as it should.',
    },
    warning: {
      description: 'Degraded or needs attention, while still working: payment due soon, slow sync, low stock.',
      useWhen: 'Someone should look soon, and nothing has failed yet.',
    },
    hostile: {
      description: 'Failed or destructive: a declined payment, a failed deploy, a delete that cannot be undone.',
      useWhen: 'Something broke or was refused, or the action destroys data.',
    },
    info: {
      description: 'In progress, or neutral news: syncing, scheduled, a tip.',
      useWhen: 'Something is happening or worth knowing, and it is neither good nor bad.',
    },
    signal: {
      description: 'Brand emphasis in orange: a sale, a new feature, the selected thing. Not good or bad news.',
      useWhen: 'The eye should land on it for a reason that is neither success nor failure.',
    },
    neutral: {
      description: 'Inactive, or plain information with no status: a draft, an archived item, a count.',
      useWhen: 'The thing has no state worth colouring, or is switched off.',
    },
  },
}

const categoryHue = (warning: string): VocabularyValue => ({
  description: `A category hue with no status meaning${warning}.`,
  useWhen: 'The category got this hue from CATEGORY_COLORS when it was made, and keeps it on every screen.',
})

/** The ten category colours: "these belong together", never good or bad. */
const CATEGORY_COLOR: Vocabulary = {
  description:
    'A category colour for a group people make themselves, like a project tag or a topic. It means "these belong together", never good or bad.',
  values: {
    gray: {
      description: 'A category hue with no status meaning, and the quietest of the ten.',
      useWhen: 'A catch-all group such as Other or Unsorted, or the category got gray from CATEGORY_COLORS.',
    },
    brown: categoryHue(''),
    orange: categoryHue(': orange here is not the brand signal'),
    yellow: categoryHue(': yellow here is not a warning'),
    green: categoryHue(': green here is not a success'),
    teal: categoryHue(''),
    blue: categoryHue(': blue here is not information or progress'),
    purple: categoryHue(''),
    pink: categoryHue(''),
    red: categoryHue(': red here is not an error'),
  },
}

/** Solid or subtle: how loud a chip is, at the same meaning. */
const EMPHASIS: Vocabulary = {
  description: 'How loud the chip is. The meaning stays the same; only the weight changes.',
  values: {
    subtle: {
      description: 'Outline look: a 1px border and coloured text, with no fill. The quiet default.',
      useWhen: 'Most places: rows, cards and tables, where several chips sit together.',
    },
    solid: {
      description: 'Filled block with its matching ink, the same in light and dark themes.',
      useWhen: 'One chip in a group must stand out as the exception.',
    },
  },
}

/** The control heights shared by Button, IconButton, Input, Select, MultiSelect, Search,
 *  QuantityStepper and SegmentedControl, so controls of one size line up in a row. */
const CONTROL_SIZE: Vocabulary = {
  description: 'The control height, shared by every form control and button so a row of them lines up.',
  values: {
    md: {
      description: '40px tall with 14px text: the everyday height.',
      useWhen: 'Forms, dialogs and most page content.',
    },
    xs: {
      description: '24px tall, exactly the minimum target people can reliably click or tap. Not a token step.',
      useWhen: 'A dense toolbar or a table row where 32px is too tall.',
    },
    sm: {
      description: '32px tall with 12px text: the compact height.',
      useWhen: 'Filter bars, toolbars, table rows and other dense layouts.',
    },
    lg: {
      description: '48px tall with 16px text: the prominent height.',
      useWhen: 'A single main task on a sparse page, like a sign-in form or a hero search.',
    },
  },
}

const headingLevel = (n: number, useWhen: string): VocabularyValue => ({
  description: `Renders an h${n} element, so the outline a screen reader lists puts it at level ${n}.`,
  useWhen,
})

/** The heading element a component renders. Looks stay the same at every level: the level is for
 *  the document outline, which a screen reader user moves through by heading. */
const HEADING_LEVEL: Vocabulary = {
  description:
    'Which heading element it renders. The look stays the same at every level; pick the level that fits the page outline, one below the heading the component sits under.',
  values: {
    '1': headingLevel(1, 'It is the page title. A page has exactly one.'),
    '2': headingLevel(2, 'It sits directly under the page title.'),
    '3': headingLevel(3, 'It sits inside a section that has an h2.'),
    '4': headingLevel(4, 'It sits inside a subsection that has an h3.'),
    '5': headingLevel(5, 'It sits inside a part that has an h4.'),
    '6': headingLevel(6, 'It sits inside a part that has an h5.'),
  },
}

const ORIENTATION: Vocabulary = {
  description: 'Which way the parts run.',
  values: {
    horizontal: {
      description: 'Laid out left to right, across the width.',
      useWhen: 'There is room across, as on most desktop layouts and in a toolbar.',
    },
    vertical: {
      description: 'Laid out top to bottom, down the height.',
      useWhen: 'Space runs down rather than across: a narrow column, a side panel or a phone.',
    },
  },
}

/** Which side of its trigger a popup opens on. */
const POPUP_SIDE: Vocabulary = {
  description: 'Which side of the trigger it opens on. It moves to the opposite side when there is no room.',
  values: {
    top: {
      description: 'Above the trigger, and flips below it when there is no room up there.',
      useWhen: 'A hint on a control, where the content under it must stay visible.',
    },
    right: {
      description: 'To the right of the trigger, and flips to the left when there is no room there.',
      useWhen: 'The trigger sits in a left-hand sidebar or rail, where a hint above or below would cover its neighbours.',
    },
    bottom: {
      description: 'Below the trigger, and flips above it when there is no room down there.',
      useWhen: 'The trigger sits at the top of the page, where a hint above would be cut off.',
    },
    left: {
      description: 'To the left of the trigger, and flips to the right when there is no room there.',
      useWhen: 'The trigger sits at the right-hand edge of the page, like the last control in a toolbar.',
    },
  },
}

/** Which edge of the screen a drawer slides in from. */
const EDGE: Vocabulary = {
  description: 'Which edge of the screen it slides in from and stays attached to.',
  values: {
    right: {
      description: 'Slides in from the right-hand edge of the screen and stays attached to it.',
      useWhen: 'Tools that act on the page, such as filters, or one item’s details beside a list.',
    },
    left: {
      description: 'Slides in from the left-hand edge of the screen, where a sidebar would sit.',
      useWhen: 'Navigation on a narrow screen.',
    },
  },
}

const METER_SCALE: Vocabulary = {
  description: 'How a value maps to a bar length.',
  values: {
    linear: {
      description: 'Length grows in proportion to the value: twice the value, twice the bar.',
      useWhen: 'The values are within one order of magnitude, so the small ones stay visible.',
    },
    log: {
      description: 'Length grows with the logarithm: each tenfold step adds the same length.',
      useWhen: 'The values span several orders of magnitude, such as 12 against 40,000 requests.',
    },
  },
}

/** A menu item or an action button that destroys something. */
const ACTION_TONE: Vocabulary = {
  description: 'Whether the action destroys something.',
  values: {
    default: {
      description: 'An ordinary action, drawn the same way as the actions beside it.',
      useWhen: 'Anything that can be undone or changes nothing permanent.',
    },
    hostile: {
      description: 'A destructive action that cannot be undone, drawn in the hostile colour.',
      useWhen: 'Delete, remove, revoke: the item or the data is gone afterwards.',
    },
  },
}

/** The DOM element a component renders as its root. Looks stay the same. */
const ELEMENT: Vocabulary = {
  description: 'Which element it renders as its root. The look stays the same; the element is for the page structure.',
  values: {
    div: { description: 'A plain container with no meaning of its own for assistive tech.', useWhen: 'It is not a self-contained item or a section of the page.' },
    article: { description: 'A self-contained item that would make sense on its own, announced as an article.', useWhen: 'It is one entry in a feed or a grid: a post, a product, a comment.' },
    section: { description: 'A themed part of the page, a region when it has a heading.', useWhen: 'It groups a part of the page that has its own heading.' },
    li: { description: 'A list item, so assistive tech counts it as one of a set.', useWhen: 'It sits directly inside a ul or ol, such as inside List.' },
  },
}

// Booleans every control means the same way.
const DISABLED: Vocabulary = {
  description: 'Turned off: it can not be used, and assistive tech says it is unavailable. Say why in text nearby.',
}
const INVALID: Vocabulary = {
  description: 'The value has a problem: sets aria-invalid and shows the invalid border. FormField sets it from its error.',
}
const REQUIRED: Vocabulary = {
  description: 'The form can not be sent without a value: sets aria-required, so a screen reader says so.',
}
const LOADING: Vocabulary = {
  description: 'Waiting for work to finish: shows a placeholder or spinner and sets aria-busy.',
}
const OPEN: Vocabulary = {
  description: 'Whether it is showing, when the page controls it. Pair it with onOpenChange.',
}

export const VOCABULARIES: Record<string, Vocabulary> = {
  'status-tone': STATUS_TONE,
  'category-color': CATEGORY_COLOR,
  emphasis: EMPHASIS,
  'control-size': CONTROL_SIZE,
  'heading-level': HEADING_LEVEL,
  orientation: ORIENTATION,
  'popup-side': POPUP_SIDE,
  edge: EDGE,
  'meter-scale': METER_SCALE,
  'action-tone': ACTION_TONE,
  element: ELEMENT,
  disabled: DISABLED,
  invalid: INVALID,
  required: REQUIRED,
  loading: LOADING,
  open: OPEN,
}

/** A trait as the pages and the manifest print it: every description filled in from the meta or
 *  its vocabulary, values as objects, and the default value when the props table gives one. A
 *  field neither supplies stays undefined, and the gate names it. */
export type ResolvedTrait = {
  id: string
  traitType: 'variant' | 'state'
  kind: 'enum' | 'boolean'
  description?: string
  useWhen?: string
  vocabulary?: string
  appliesTo?: string[]
  default?: string
  values?: Array<{ id: string; description?: string; useWhen?: string }>
}

/** The props table's default for a trait, without quotes: `"'md'"` -> `md`, `'false'` -> `false`.
 *  A row qualified with one of the trait's parts (`scale (MeterAxis)` or `scale (Axis)`) wins over
 *  the plain row, so a part whose default differs can say so. */
export function traitDefault(
  meta: Pick<ComponentMeta, 'props'> & { name?: string },
  trait: Pick<Trait, 'id' | 'appliesTo'>
): string | undefined {
  const parts = trait.appliesTo ?? []
  const forPart = meta.props.find(candidate => {
    const match = candidate.name.match(/^(.+) \(([^)]+)\)$/)
    return (
      !!match &&
      match[1].split(' / ').includes(trait.id) &&
      parts.some(part => part === match[2] || part === `${meta.name ?? ''}${match[2]}`)
    )
  })
  const row =
    forPart ??
    meta.props.find(
      candidate =>
        candidate.name === trait.id ||
        candidate.name.split(' / ').includes(trait.id) ||
        candidate.name.startsWith(`${trait.id} (`)
    )
  return row?.default?.replace(/^['"](.*)['"]$/, '$1')
}

export function resolveTrait(meta: Pick<ComponentMeta, 'props'> & { name?: string }, trait: Trait, vocabularies = VOCABULARIES): ResolvedTrait {
  const vocabulary = trait.vocabulary ? vocabularies[trait.vocabulary] : undefined
  const fallback = trait.kind === 'boolean' ? 'false' : undefined
  const resolved: ResolvedTrait = {
    id: trait.id,
    traitType: trait.traitType,
    kind: trait.kind,
    description: trait.description ?? vocabulary?.description,
  }
  const useWhen = trait.useWhen ?? vocabulary?.useWhen
  if (useWhen) resolved.useWhen = useWhen
  if (trait.vocabulary) resolved.vocabulary = trait.vocabulary
  if (trait.appliesTo) resolved.appliesTo = trait.appliesTo
  const byDefault = traitDefault(meta, trait) ?? fallback
  if (byDefault !== undefined) resolved.default = byDefault
  if (trait.values) {
    resolved.values = trait.values.map(value => {
      const own = typeof value === 'string' ? { id: value } : value
      const shared = vocabulary?.values?.[own.id]
      const out: { id: string; description?: string; useWhen?: string } = {
        id: own.id,
        description: own.description ?? shared?.description,
      }
      const valueUseWhen = own.useWhen ?? shared?.useWhen
      if (valueUseWhen) out.useWhen = valueUseWhen
      return out
    })
  }
  return resolved
}

export const resolveTraits = (meta: Pick<ComponentMeta, 'props' | 'traits'>, vocabularies = VOCABULARIES) =>
  (meta.traits ?? []).map(trait => resolveTrait(meta, trait, vocabularies))

/** Words that carry no meaning of their own in a description. */
const FILLER = new Set(
  'a an the is are it its this that of to in on at for and or with as by be value values variant option default size tone state set sets when true false shows show it'.split(
    ' '
  )
)
/** What a short value name stands for, so "Small" for `sm` counts as repeating the name. */
const SPELLED = { xs: ['extra', 'small'], sm: ['small'], md: ['medium'], lg: ['large'], xl: ['extra', 'large'] } as Record<
  string,
  string[]
>

const words = (text: string) =>
  text
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean)

/** True when a description says nothing beyond the names it describes: fewer than three words are
 *  left once the names (the value, the trait, what a short name stands for) and filler are taken
 *  out. "Small." for `sm`, "Shows the value." for `showValue` and "The ok tone." for `ok` all
 *  repeat the name; "32px tall, for dense layouts." does not. DSDS calls this a circular
 *  definition: say what the value adds. */
export function restatesName(text: string | undefined, names: string[]): boolean {
  if (!text?.trim()) return true
  const named = new Set(names.flatMap(name => [...words(name), ...(SPELLED[name] ?? [])]))
  return words(text).filter(word => !named.has(word) && !FILLER.has(word)).length < 3
}
