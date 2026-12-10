/** How each system rule (the Rules section of AGENTS.md) is checked, by its id there. AGENTS.md
 *  stays prose a person and an agent read; this is the same rule's `checks` (DSDS 0.25, see
 *  `RuleCheck` in meta.ts), kept beside the component rules' own. The generator puts them on every
 *  component page that references the rule and in public/manifest/rules.json, and
 *  `npm run check:rules` fails on an id AGENTS.md does not have or a file that does not exist.
 *
 *  A rule missing here is checked by nothing, and its pages say so. Add a check only when it fails
 *  on code that breaks the rule: a test that proves a component behaves is not one.
 *
 *  Types only, and no runtime imports: the generator loads this file in plain Node. */
import type { RuleCheck } from './meta'

/** The review checklist every screen goes through before it is called done
 *  (`skills/division-ds/commands/review.md`, also the MCP tool `get_review_checklist`). */
const REVIEW = 'skills/division-ds/commands/review.md'
const review = (line: string, cases?: string): RuleCheck => ({
  kind: 'manual',
  href: REVIEW,
  note: `the review checklist's "${line}" line${cases ? `, ${cases}` : ''}`,
})

/** The colour gate. In this repository `npm run check:token-discipline` runs it over src/; in a
 *  project that uses the components, `division-ds check` and the MCP tool `validate_code` run the
 *  same code (scripts/lib/token-discipline.mjs). */
const tokenGate = (note: string): RuleCheck => ({ kind: 'programmatic', href: 'scripts/check-token-discipline.mjs', role: 'lint-rule', note })
/** The checks only `division-ds check` and `validate_code` run (scripts/lib/check-text.mjs). */
const consumerGate = (href: string, note: string): RuleCheck => ({ kind: 'programmatic', href, role: 'lint-rule', note })
/** The ARC-style agent battery (`node scripts/agent-battery.mjs run`), run by a person before a
 *  release and never in verify, since it spends the Claude plan. Fresh agents get only the generated
 *  docs; their answers are graded by code against the manifest, and the run fails a rule when an
 *  agent that followed the docs broke it. Its result is dated under docs/agent-eval/. */
const battery = (note: string): RuleCheck => ({ kind: 'generative', href: 'scripts/agent-battery.mjs', role: 'agent-test', note })
/** Its job S1: nine screens built from the docs alone, then validate_code over each. */
const screens = (what: string) => battery(`job S1, before a release: agents build nine screens from the docs alone, and it fails on any ${what} that \`validate_code\` finds in them`)

export const systemRuleChecks: Record<string, RuleCheck[]> = {
  'import-own-file': [
    {
      kind: 'programmatic',
      href: 'tsconfig.app.json',
      note: 'the system declares no path alias, so an aliased import does not resolve and `tsc` fails; a barrel import still compiles',
    },
  ],
  'colour-tokens-only': [
    tokenGate('`primitive-in-component`: a ramp step where a semantic token belongs, in a component'),
    review('Tokens only'),
    screens('hex, palette class or primitive ramp step'),
  ],
  'no-literal-colours': [
    tokenGate('`raw-colour`, `palette-class` and `unknown-token`: a hex, a colour function (RGB, HSL, OKLCH), a Tailwind palette class, or a token name that does not exist'),
    review('Tokens only', 'for a colour the gate cannot see, such as one built in a variable'),
    screens('hex, colour function, palette class or invented token'),
  ],
  'page-title': [review('Headings')],
  'vocabulary-sample-copy': [
    {
      kind: 'programmatic',
      href: 'scripts/check-vocabulary.mjs',
      role: 'lint-rule',
      note: 'in this repository, over src/, scripts/ and e2e/, sample copy included',
    },
  ],
  'sample-replicas': [
    {
      kind: 'programmatic',
      href: 'scripts/check-vocabulary.mjs',
      role: 'lint-rule',
      note: 'in this repository: the replica group of the banned words names what a product is never called',
    },
  ],
  'status-with-word': [review('Status')],
  'text-size-floor': [review('Text size')],
  'formfield-wraps-controls': [
    consumerGate(
      'scripts/lib/props-validator.mjs',
      '`missing-label` in `division-ds check` and `validate_code`: a Select, MultiSelect, QuantityStepper or date or time field with no `label` and no FormField around it; an Input or a Textarea is not caught',
    ),
    review('Forms', 'for an Input or a Textarea outside a FormField'),
    screens('`missing-label`'),
  ],
  'label-toggles': [review('Forms')],
  'error-summary': [review('Forms')],
  'button-gap': [
    {
      kind: 'programmatic',
      href: 'scripts/check-button-spacing.mjs',
      role: 'lint-rule',
      note: '`touching-buttons`, in this repository and through `division-ds check` and `validate_code`; buttons rendered from a map or by another component are invisible to it',
    },
    review('Buttons', 'for the rows the gate cannot see'),
    screens('pair of touching buttons'),
  ],
  'busy-loading': [review('Buttons')],
  'say-why-disabled': [review('Buttons')],
  'one-primary': [review('Buttons')],
  'icon-button-label': [
    {
      kind: 'programmatic',
      href: 'src/components/atoms/icon-button/IconButton.tsx',
      note: 'TypeScript rejects an IconButton without `label`; a plain button holding only an icon still compiles',
    },
    review('Buttons', 'for an icon-only action that is not an IconButton'),
  ],
  'tooltip-not-label': [
    {
      kind: 'programmatic',
      href: 'src/components/atoms/icon-button/IconButton.tsx',
      note: 'TypeScript rejects an IconButton without `label`, so a Tooltip cannot stand in for it',
    },
  ],
  'focus-ring': [review('Focus')],
  'reduced-motion': [review('Motion')],
  'no-autoplay': [review('Motion')],
  'say-response': [
    consumerGate('scripts/lib/ai-copy.mjs', '`assistant-copy` in `division-ds check` and `validate_code`: "answer" in the interface text of an assistant component'),
    screens('"answer" in assistant copy (the AssistantPanel screen)'),
  ],
  'no-ai-label': [
    consumerGate('scripts/lib/ai-copy.mjs', '`ai-in-cta` in `division-ds check` and `validate_code`: "AI" in the label or `aria-label` of any button'),
    screens('button labelled "AI"'),
  ],
  'no-please': [
    consumerGate('scripts/lib/ai-copy.mjs', '`assistant-copy` in `division-ds check` and `validate_code`: "please" or "!" in the interface text of an assistant component'),
    screens('"please" or "!" in assistant copy (the AssistantPanel screen)'),
  ],
  'no-popover-combobox': [
    battery('job E1, before a release: it fails when an agent reading the component index says Popover, Combobox or one of their other names exists, or names a component that does not exist in its place'),
  ],
}
