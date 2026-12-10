import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'NewsletterForm',
  title: 'Newsletter form',
  aliases: ['Subscribe form', 'Email signup'],
  tier: 'organisms',
  slug: 'newsletter-form',
  summary:
    "An email field, a line saying what you're agreeing to, and a button. It checks input the same way every form here does, is honest about waiting while it sends, and tells you when it worked.",
  anatomy: [
    {
      part: 'Form',
      description:
        'Screen readers name it by the label prop. It sits on opaque surface.base, in a hairline frame with the corner crosshair.',
    },
    {
      part: 'Error summary',
      description:
        "Appears when a submit fails and takes focus. Its entry moves focus to the field. It waits for someone to try submitting: leaving the field (a blur) never brings it up on its own.",
    },
    {
      part: 'Email',
      description: 'A FormField wrapped around an Input, set to type email, autocomplete email and required.',
    },
    {
      part: 'Consent',
      description:
        "Required. What subscribing means and how to stop. Screen readers read it as the submit button's description.",
    },
    {
      part: 'Submit',
      description:
        "A Button that keeps focus and shows it's busy while onSubmit is pending. aria-busy and aria-disabled, two ARIA attributes (Accessible Rich Internet Applications, the labels screen readers rely on), tell screen readers the same.",
    },
    {
      part: 'Submit error',
      description:
        'An alert region that is always there and gets its text when onSubmit fails. The visible message only appears then. It clears before the next try.',
    },
    {
      part: 'Success',
      description:
        'Takes the place of the form: a check icon, a heading that takes focus, and the address that was subscribed.',
    },
    {
      part: 'Status',
      description:
        "Hidden from view and present from the start. It announces the success only if focus had already left the form.",
    },
  ],
  props: [
    {
      name: 'label',
      type: 'string',
      description:
        "Required. The form's accessible name, the name screen readers say, e.g. \"Newsletter sign-up\". Leaving it out is a compile error.",
    },
    {
      name: 'onSubmit',
      type: '(email: string) => void | Promise<void>',
      description:
        "Required. Called with the trimmed address once it passes validation. Resolve (finish successfully) to show the success state. Reject (fail) to show the alert, and what was typed stays in the field.",
    },
    {
      name: 'consent',
      type: 'ReactNode',
      description: 'Required. The consent line. Leaving it out is a compile error.',
    },
    {
      name: 'fieldLabel',
      type: 'string',
      default: "'Email'",
      description:
        "The field's label and the name screen readers say for it, as one string. Say what the address is for when the page might have another email field, such as a footer under a sign-in form.",
    },
    { name: 'submitLabel', type: 'string', default: "'Subscribe'", description: 'The button text. The button is secondary, so a sign-up in a footer never competes with the page’s one primary action.' },
    {
      name: 'busyLabel',
      type: 'string',
      default: "'Subscribing'",
      description: 'What a screen reader hears while onSubmit is pending.',
    },
    { name: 'successTitle', type: 'string', default: "'You are subscribed'", description: 'The success heading.' },
    {
      name: 'successBody',
      type: '(email: string) => ReactNode',
      default: 'email => `Updates go to ${email}.`',
      description: 'The line under the success heading. It receives the subscribed address.',
    },
    {
      name: 'headingLevel',
      type: '2 | 3 | 4',
      default: '3',
      description:
        'The level of the error summary heading and the success heading. Make it one below the heading of the section the form sits in.',
    },
    { name: 'className', type: 'string', description: 'Added to the root element.' },
    {
      name: 'ref',
      type: 'Ref<HTMLDivElement>',
      description: 'Passed to the root element, which stays on the page when the success message replaces the form.',
    },
  ],
  traits: [
    {
      id: 'headingLevel',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'heading-level',
      description:
        'Which heading element the error summary heading and the success heading render. Make it one below the heading of the section the form sits in. The look stays the same.',
      values: ['3', '2', '4'],
    },
  ],
  keyboard: [
    { key: 'Tab', does: 'Moves to the error summary entry, once a failed submit shows it, then the email field, then the submit button, which a screen reader reads with the consent line as its description. Once subscribed, the form is replaced by a message with no stops.' },
    { key: 'Enter', does: 'In the field or on the submit button, submits the address. A failed check moves focus to the error summary; success replaces the form and moves focus to the success heading, unless focus had already left the form, when it stays where it is and the success is announced instead. While a submit is pending, nothing happens. On the error summary entry, focus moves to the field.' },
    { key: 'Space', does: 'On the submit button, submits as Enter does, when the key is released. On the error summary entry, which is a link, Space scrolls the page instead. In the field it types a space.' },
  ],
  whenToUse: [
    { level: 'should', statement: 'Collecting one email address for a newsletter, with a consent line.' },
    {
      level: 'should-not',
      statement: 'Creating an account.',
      alternatives: [
        { to: 'AuthForm', note: 'the person signs up for an account, with a password or a code.' },
      ],
    },
  ],
  rules: [
    {
      id: 'reject-on-failure',
      level: 'must',
      statement: 'Reject `onSubmit` when the request fails, so the form shows the alert and keeps the address.',
    },
    {
      id: 'heading-level-below-section',
      level: 'must',
      statement: 'Set `headingLevel` to one below the section heading above it.',
      checks: [
        {
          kind: 'manual',
          href: 'skills/division-ds/commands/review.md',
          note: 'the review checklist\'s "Headings" line',
        },
      ],
    },
    { sameAs: 'form-paints-surface', level: 'must' },
    {
      id: 'consent-says-how-often',
      level: 'should',
      statement: 'Say in the consent line how often you write and how to stop.',
    },
    {
      id: 'section-heading-says-topic',
      level: 'should',
      statement: 'Start the section it sits in with a heading that says what the emails are about.',
    },
    {
      id: 'no-network-code',
      level: 'should-not',
      statement:
        'Put network code in it, because `onSubmit` belongs to you and the form handles busy, failure and success.',
    },
    {
      id: 'no-name-field',
      level: 'should-not',
      statement: 'Ask for a name, because having just one field is the point.',
    },
    {
      id: 'no-pre-ticked-consent',
      level: 'must-not',
      statement: 'Pre-tick anything, or sign people up as a side effect of another form.',
    },
  ],
}
