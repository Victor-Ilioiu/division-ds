/** The one description of a component. Its docs page renders it, and `scripts/build-agent-docs.mjs`
 *  generates the markdown page, the bundles behind `llms.txt` and the JSON manifest from it, so a
 *  person and an agent read the same contract. `meta.test.ts` holds `props` against the
 *  component's real TypeScript props, which is what keeps a hand-written table from going stale.
 *
 *  Types only, and no imports: the generator loads `*.meta.ts` files in plain Node. Shared trait
 *  meanings are named by id (`vocabulary: 'status-tone'`) and live in `traits.ts`. */

export type PropRow = { name: string; type: string; default?: string; description: string }
/** One key a component answers to: a definitions item of a DSDS 0.25 section with
 *  `context: keyboard` (designsystemdocspec.org), where `key` is the term and `does` the
 *  definition.
 *
 *  - `key` is one key or one chord, named as KeyboardEvent.key names it (`Enter`, `Escape`,
 *    `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control. A chord joins
 *    its keys with `+`, modifiers first: `Shift+Tab`, `Ctrl+K`. Two keys that do the same thing are
 *    two rows, so Enter and Space on a button each say what they do. A key is listed once; its
 *    sentence covers every place it works ("On the trigger, ... In the list, ...").
 *  - `does` is the result, never the key again ("Escape: escapes the dialog" fails the gate), and
 *    says where focus goes when the key closes, removes or cancels something. */
export type KeyRow = { key: string; does: string }

/** What a component that takes no keyboard input says instead of a key table: one sentence on
 *  why, and what takes the focus instead when something does ("Not focusable: the button or link
 *  that wraps it takes the focus."). DSDS has no way to say this; it is Division DS's own, so a
 *  reader can tell "no keys" from "keys not written down yet". The gate refuses it when the
 *  component's source renders something focusable (scripts/lib/keyboard.mjs). */
export type NoKeyboard = { none: string }

/** Either every key, at least one, or none with a reason. Required, so a new component decides. */
export type Keyboard = [KeyRow, ...KeyRow[]] | NoKeyboard
export type AnatomyRow = { part: string; description: string }

/** How strong a rule is, strongest first (RFC 2119, as DSDS 0.25 writes it: lowercase data). The
 *  page shows it as a tag beside the sentence, so the sentence never says MUST in capitals. */
export type RuleLevel = 'must' | 'should' | 'may' | 'should-not' | 'must-not'

/** Code for a rule. A should-not or must-not rule shows the wrong code, on purpose, and may show
 *  the fix beside it; a must, should or may rule shows the right code. */
export type RuleExample = { wrong?: string; right?: string }

/** How a rule is checked, and by what: one check of DSDS 0.25's guideline item `checks`
 *  (designsystemdocspec.org; it replaced `checkedBy`, which is gone).
 *
 *  - `kind`: `programmatic` is code (a test, a gate script, the type checker), `discriminative` a
 *    trained classifier, `generative` a model judging the rule's statement, `manual` a person.
 *  - `href`: the file that runs it, from the repository root (`scripts/check-button-spacing.mjs`,
 *    `src/components/atoms/button/Button.test.tsx`). Required for programmatic and discriminative
 *    (DSDS-03), and the gate fails when the file does not exist, so a renamed gate breaks the
 *    build instead of leaving a page that names it. For a manual check, the checklist the person
 *    follows (`skills/division-ds/commands/review.md`).
 *  - `role`: what `href` is: `test`, `lint-rule` (a gate over code), `classifier` or `agent-test`.
 *    Left out for the type checker, where `href` is the file with the props type.
 *  - `to`: an entry or a rule in this system the check works from (`button`, `division-ds#focus-ring`).
 *  - `note`: what it catches, and what it does not. Required on a manual check: which cases the
 *    person looks at, such as the ones the automated check above it flagged.
 *
 *  A check counts only if it fails when code breaks the rule. A component's own test that proves
 *  the component behaves (Button stays focusable while loading) does not check a rule about how a
 *  screen uses it (give a busy button `loading`). When nothing checks a rule, leave `checks` out:
 *  the page then says nothing checks it, which is the truth an agent needs. */
export type RuleCheck = {
  kind: 'programmatic' | 'discriminative' | 'generative' | 'manual'
  href?: string
  to?: string
  role?: 'test' | 'lint-rule' | 'classifier' | 'agent-test'
  note?: string
}

/** One rule of this component. `id` is its address on the page (`button#one-primary-per-page`):
 *  lowercase words joined by dashes, unique in the component, and never changed once published.
 *  Reword the statement, keep the id; a rule that goes has its address added to
 *  `retired-rules.json`. `statement` is one sentence a reviewer can pass or fail, with the reason
 *  in it ("..., so the main action is obvious at a glance"). For should-not and must-not it names
 *  the thing not to do, without "Don't": the tag already says it. `checks`: see `RuleCheck`. */
export type OwnRule = { id: string; level: RuleLevel; statement: string; example?: RuleExample; checks?: RuleCheck[] }

/** A system rule from AGENTS.md that this component is bound by, by its id there (`focus-ring`
 *  for `division-ds#focus-ring`): referenced, not copied (DSDS `same-as`). `level` repeats the
 *  system rule's level, so the order of this list can be read here; the gate checks it matches.
 *  `example` shows the rule with this component, when that helps. The system rule's own checks
 *  (`system-rule-checks.ts`) come with it; `checks` here adds the ones that hold it for this
 *  component only. */
export type SharedRule = { sameAs: string; level: RuleLevel; example?: RuleExample; checks?: RuleCheck[] }

export type Rule = OwnRule | SharedRule

export type Tier = 'atoms' | 'molecules' | 'organisms'

/** One value of an enum trait. `id` is the value exactly as code writes it (`'ok'`, `3`, `16/9`
 *  all become the strings `ok`, `3`, `16/9`). `description` says what the value is for, never the
 *  value's name again: "Small" for `sm` fails the gate. `useWhen` is the situation that calls for
 *  it, and is required on a variant's values (it fills the "Use when" column).
 *
 *  Both may be left out when the trait names a `vocabulary` that defines the value: the shared
 *  meaning is then used, so `warning` reads the same on Badge, Alert and StatusChip. Write them
 *  only to say something the shared meaning does not. */
export type TraitValue = { id: string; description?: string; useWhen?: string }

/** One way a component varies, in the shape of DSDS 0.25 `traits`
 *  (designsystemdocspec.org): a variant is chosen by the caller (size, tone), a state is something
 *  the component is in (loading, disabled, open).
 *
 *  - `id` is the prop's name exactly.
 *  - `kind: 'enum'` lists `values`, which the gate holds equal to the prop's TypeScript union: a
 *    value added in code without a meaning fails, and so does a listed value that no longer exists.
 *    The first value is the default, and equals the props table's `default` when there is one.
 *  - `kind: 'boolean'` has no values; `description` says what `true` does. A boolean variant also
 *    takes `useWhen`.
 *  - `appliesTo` names the exports that take the prop, when it is not (only) the component itself:
 *    `['AccordionTrigger']`, `['MeterRow', 'MeterBar']`.
 *  - `vocabulary` names a shared definition in `src/components/docs/traits.ts`; it supplies the
 *    trait's description and each value's meaning where the meta leaves them out. */
export type Trait = {
  id: string
  traitType: 'variant' | 'state'
  kind: 'enum' | 'boolean'
  description?: string
  useWhen?: string
  vocabulary?: string
  appliesTo?: string[]
  values?: Array<string | TraitValue>
}

/** What holds a combination, strongest first:
 *  - `types`: the wrong code does not compile. `combos.test.mjs` compiles every example and fails
 *    when a `types` combination's wrong code does compile, so the page never claims a guard the
 *    types do not have.
 *  - `runtime`: the component settles it when it runs (it ignores one prop, or warns).
 *  - `check`: `division-ds check` and the MCP tool `validate_code` flag it, read from this data.
 *  - `none`: only a reviewer holds it.
 *  A Division DS field: DSDS combos have no field for it, so a DSDS export puts it under
 *  `$extensions`. */
export type ComboEnforcement = 'types' | 'runtime' | 'check' | 'none'

/** A pairing of traits, in the shape of DSDS 0.25 `combos` (designsystemdocspec.org).
 *
 *  - `subject` and each of `items` is a trait id or `traitId.valueId`, of this component's own
 *    `traits` (DSDS-09: the gate fails on a name that is not one). A trait id alone means the prop
 *    is passed (`color`), or set to true for a boolean (`asChild`). `variant.link` means the prop
 *    has that value, or is left out and that value is its default.
 *  - `level`: `must-not` and `should-not` forbid the subject with any of the items; `must` and
 *    `should` require or recommend at least one of them beside it. `may` is not used.
 *  - `note`: one sentence, why the pairing holds.
 *  - `example`: the wrong code (the subject without what it needs, or with what it must not have)
 *    and the fix. Both are compiled by `combos.test.mjs`; see `ComboEnforcement`. */
export type Combo = {
  subject: string
  level: Exclude<RuleLevel, 'may'>
  items: string[]
  note: string
  enforcedBy: ComboEnforcement
  example: { wrong: string; right: string }
}

/** Another component, and the condition that picks it over this one: DSDS 0.25 `alternatives`
 *  (rel `alternative-to`). `to` is the other component's export name (`AlertDialog`). `note` is the
 *  deciding condition, written to follow "Use <to> instead when", in lower case and ending with a
 *  full stop, so the pair renders as one sentence: "Use AlertDialog instead when the person must
 *  confirm a destructive action before anything else."
 *
 *  Look-alikes name each other: if this component names `to`, `to` names this one back, with its
 *  own condition (`npm run check:rules` fails a one-way pair). */
export type Alternative = { to: string; note: string }

/** One situation in the "When to use" section, in the shape of a DSDS 0.25 guidelines item under
 *  `framing: when-to-use`. `should`: a situation this component is the answer to. `should-not`: a
 *  situation it is not, with the better component in `alternatives` where there is one. The
 *  statement is one sentence naming the situation ("A form has one main action, such as Save."),
 *  never an instruction. */
export type WhenToUseItem =
  | { level: 'should'; statement: string }
  | { level: 'should-not'; statement: string; alternatives?: Alternative[] }

export type ComponentMeta = {
  /** The component's export name, and the stem of its files: `IconButton`. */
  name: string
  /** The docs page's heading: `Icon button`. */
  title: string
  /** Other names people and agents search for this component by, such as `Modal` for Dialog or
   *  `Toggle` for Switch: the names other libraries use. DSDS 0.25 `metadata.aliases`. The index
   *  (`public/docs/components/README.md`), the page, llms.txt and the MCP lookup carry them, so an
   *  agent that asks for a Modal lands on Dialog instead of deciding there is none. An alias is
   *  never another component's name or alias, nor a name in `not-in-system.ts`; the generator
   *  fails on one that is. Leave it out when the component has no other common name. */
  aliases?: string[]
  tier: Tier
  /** The folder name, and the last segment of the docs URL: `icon-button`. */
  slug: string
  summary: string
  /** When to reach for this component, and when not: should situations first, then should-not,
   *  at least one of each. The page opens with it (`## When to use`, before Import and the rules),
   *  and the first should situation is the "Best for" on the component's line in `llms.txt`, so
   *  an agent can choose from the index before it opens a page. See `WhenToUseItem`. */
  whenToUse: WhenToUseItem[]
  /** Look-alikes not already named in a should-not situation: each renders as one sentence under
   *  the situations. See `Alternative`. */
  alternatives?: Alternative[]
  /** What the page around it must supply: a provider at the root, a wrapper, a landmark. */
  requires?: string[]
  anatomy: AnatomyRow[]
  props: PropRow[]
  /** Every way the component varies: each union prop, and each boolean that changes how it looks or
   *  what state it is in. See `Trait`. */
  traits: Trait[]
  /** Pairings of traits that are not allowed, or that only work together. See `Combo`. Left out
   *  when the component has none. `npm run check:agent-docs` checks each name against `traits`. */
  combos?: Combo[]
  /** Every key it answers to, or `{ none }` with the reason it takes none. See `KeyRow`. */
  keyboard: Keyboard
  /** The rules, ordered must, should, may, should-not, must-not. `npm run check:agent-docs`
   *  checks the levels, ids, order and sentences (scripts/lib/rules.mjs). */
  rules: Rule[]
}
