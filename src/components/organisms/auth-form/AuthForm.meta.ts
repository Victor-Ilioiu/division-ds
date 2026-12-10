import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'AuthForm',
  title: 'Auth form',
  aliases: ['Login form', 'Sign-in form', 'Sign-up form'],
  tier: 'organisms',
  slug: 'auth-form',
  summary:
    "One form with four modes: sign in, create an account, reset a password, or enter a two-step code. It's built so password managers, pasting and keyboards all just work.",
  anatomy: [
    { part: 'Heading', description: "Names the form. Focus (the place your keyboard typing goes) moves here after a mode switch." },
    {
      part: 'Error summary',
      description:
        "Shows up when a submit fails and takes focus. Each entry jumps to its field. It waits for a real submit attempt: leaving a field (a blur) never brings it up, so it can't shove aside a field someone's about to click.",
    },
    { part: 'Fields', description: 'A FormField around each Input, with its help and error text connected to it.' },
    {
      part: 'Show password',
      description:
        "An icon button inside the password field that shows the typed text. It uses Input's revealable option, reports on or off through aria-pressed (ARIA, Accessible Rich Internet Applications, is a set of attributes that tell screen readers what a control is doing), and keeps the same name either way. The text hides again on submit and on a mode switch.",
    },
    { part: 'Submit', description: "A Button that stays focusable and shows it's busy while the caller works." },
    { part: 'Confirmation', description: "A status line that's always on the page. Reset mode uses it." },
    { part: 'Submit error', description: "An alert that's always present and gets its text when onSubmit rejects (the visible copy only appears then). It clears on the next submit and on a mode switch." },
    { part: 'Mode links', description: "Shown when onModeChange is given: forgot password, create an account, back to sign in. They're buttons, since they change the form in place, but they look exactly like Link: signal text, an underline that thickens on hover, a pointer cursor and a focus ring." },
  ],
  props: [
    { name: 'mode', type: "'sign-in' | 'create-account' | 'reset-password' | 'verify-code'", description: 'Required. Which form shows.' },
    {
      name: 'onSubmit',
      type: '(values: AuthValues, mode: AuthMode) => void | AuthErrors | Promise<void | AuthErrors>',
      description:
        "Required. Runs once every field passes its checks. Resolve with errors keyed by field name to show them. If it rejects, a general alert for the whole form appears, so the failure isn't lost.",
    },
    { name: 'onModeChange', type: '(mode: AuthMode) => void', description: 'Offers the other modes and reports when someone switches.' },
    {
      name: 'headingLevel',
      type: '2 | 3 | 4',
      default: '2',
      description:
        "Match the page's heading outline. The error summary sits one level below. The exception is 4, the lowest heading this system uses: there the summary stays an h4 (a level-4 heading) too.",
    },
    { name: 'className', type: 'string', description: 'Merged with the root classes. Later Tailwind utilities win.' },
    { name: 'ref', type: 'Ref<HTMLFormElement>', description: 'The form.' },
  ],
  traits: [
    {
      id: 'mode',
      traitType: 'state',
      kind: 'enum',
      description:
        'Which of the four forms shows. The caller owns it, usually through the route, and moves it when someone follows a switch link such as "Forgot your password?". A switch clears the last form\'s errors; one made through a switch link moves focus to the new heading.',
      values: [
        { id: 'sign-in', description: 'Email and password, with links to reset the password or create an account.' },
        { id: 'create-account', description: 'Name, email and a password of at least 8 characters, with a link back to sign in.' },
        {
          id: 'reset-password',
          description: 'Email only. A successful submit shows a confirmation that a reset link is on its way, without saying whether the account exists.',
        },
        { id: 'verify-code', description: 'One field for the 6-digit code from an authenticator app. Spaces in a pasted code are ignored.' },
      ],
    },
    {
      id: 'headingLevel',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'heading-level',
      description:
        'Which heading element the form title renders. The error summary sits one level below it, except at 4, where it stays an h4. The look stays the same at every level.',
      values: ['2', '3', '4'],
    },
  ],
  keyboard: [
    { key: 'Tab', does: 'Moves through the form in order: the error summary entries, once a failed submit shows them; each field, with Show password right after the password field; the submit button; then the mode links, when onModeChange is given. The heading and the summary box take focus only when the form sends it there, never from Tab.' },
    { key: 'Enter', does: 'In a field or on the submit button, submits the form. If a field fails its check, focus moves to the error summary at the top; while a submit is pending, nothing happens. On an error summary entry, focus moves to that field. On a mode link, the form switches mode and focus moves to the new heading. On Show password, the password shows or goes back to dots, and focus stays on the button.' },
    { key: 'Space', does: 'On the submit button, Show password or a mode link, does what Enter does there, when the key is released. On an error summary entry, which is a link, it scrolls the page instead. In a field it types a space.' },
  ],
  whenToUse: [
    {
      level: 'should',
      statement: 'Signing in, creating an account, resetting a password or entering a two-step code.',
    },
    {
      level: 'should-not',
      statement: 'A newsletter sign-up.',
      alternatives: [
        { to: 'NewsletterForm', note: 'the form collects only an email address for a newsletter.' },
      ],
    },
    { level: 'should-not', statement: 'Any other form, which is built from FormField controls.' },
  ],
  rules: [
    {
      id: 'let-password-managers-work',
      level: 'must',
      statement:
        'Let password managers work: every field has its autocomplete token, and pasting is never blocked.',
      checks: [
        {
          kind: 'programmatic',
          href: 'src/components/organisms/auth-form/AuthForm.test.tsx',
          role: 'test',
          note: '"carries the autocomplete token a password manager expects, in every mode" and "never blocks paste", over the form\'s own fields; a paste blocked by code around the form is not caught',
        },
      ],
    },
    {
      id: 'neutral-reset-confirmation',
      level: 'must',
      statement: 'Keep the reset confirmation neutral, so it never says whether an account exists.',
      checks: [
        {
          kind: 'programmatic',
          href: 'src/components/organisms/auth-form/AuthForm.test.tsx',
          role: 'test',
          note: '"confirms a reset in a status that was already on the page" pins the form\'s own neutral wording; an error the screen returns from `onSubmit` saying no account exists is not caught',
        },
      ],
    },
    {
      id: 'errors-keyed-by-field',
      level: 'should',
      statement:
        'Resolve `onSubmit` with errors keyed by field (a wrong password, say), so they show in the summary and at the field.',
    },
    {
      id: 'rejection-shows-alert',
      level: 'should',
      statement:
        "Expect a rejected `onSubmit` to show up as its own alert instead of failing silently, because there's no field to attach it to.",
    },
    {
      id: 'no-disabled-submit-when-empty',
      level: 'should-not',
      statement: "Disable the submit button while fields are empty, because the error summary says what's missing.",
    },
    { id: 'no-keystroke-validation', level: 'should-not', statement: 'Validate on every keystroke.' },
    {
      id: 'no-error-on-hidden-field',
      level: 'should-not',
      statement:
        "Key an error to a field the current mode doesn't show (`name` while signing in, for example), because it's moved onto `email` with a `console.warn` that only shows in development; key it to a field the mode actually shows instead.",
    },
    {
      id: 'no-captcha',
      level: 'must-not',
      statement:
        'Add a CAPTCHA, a puzzle or a copy-paste block, because signing in must not test memory or copying by hand (WCAG success criterion 3.3.8; WCAG is the Web Content Accessibility Guidelines, the public rulebook for usable websites).',
    },
  ],
}
