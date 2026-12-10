# NewsletterForm

> An email field, a line saying what you're agreeing to, and a button. It checks input the same way every form here does, is honest about waiting while it sends, and tells you when it worked.

- **Other names:** Subscribe form, Email signup
- Organism. Source: `src/components/organisms/newsletter-form/NewsletterForm.tsx`
- Rendered docs page: `/components/newsletter-form`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · Collecting one email address for a newsletter, with a consent line.
- **SHOULD NOT** · Creating an account. Use [AuthForm](auth-form.md) instead when the person signs up for an account, with a password or a code.

## Import

```tsx
import { NewsletterForm } from 'src/components/organisms/newsletter-form/NewsletterForm'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` |  | Required. The form's accessible name, the name screen readers say, e.g. "Newsletter sign-up". Leaving it out is a compile error. |
| `onSubmit` | `(email: string) => void \| Promise<void>` |  | Required. Called with the trimmed address once it passes validation. Resolve (finish successfully) to show the success state. Reject (fail) to show the alert, and what was typed stays in the field. |
| `consent` | `ReactNode` |  | Required. The consent line. Leaving it out is a compile error. |
| `fieldLabel` | `string` | `'Email'` | The field's label and the name screen readers say for it, as one string. Say what the address is for when the page might have another email field, such as a footer under a sign-in form. |
| `submitLabel` | `string` | `'Subscribe'` | The button text. The button is secondary, so a sign-up in a footer never competes with the page’s one primary action. |
| `busyLabel` | `string` | `'Subscribing'` | What a screen reader hears while onSubmit is pending. |
| `successTitle` | `string` | `'You are subscribed'` | The success heading. |
| `successBody` | `(email: string) => ReactNode` | `email => `Updates go to ${email}.`` | The line under the success heading. It receives the subscribed address. |
| `headingLevel` | `2 \| 3 \| 4` | `3` | The level of the error summary heading and the success heading. Make it one below the heading of the section the form sits in. |
| `className` | `string` |  | Added to the root element. |
| `ref` | `Ref<HTMLDivElement>` |  | Passed to the root element, which stays on the page when the success message replaces the form. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `headingLevel`

Which heading element the error summary heading and the success heading render. Make it one below the heading of the section the form sits in. The look stays the same.

| Value | Meaning | Use when |
|---|---|---|
| `3` (default) | Renders an h3 element, so the outline a screen reader lists puts it at level 3. | It sits inside a section that has an h2. |
| `2` | Renders an h2 element, so the outline a screen reader lists puts it at level 2. | It sits directly under the page title. |
| `4` | Renders an h4 element, so the outline a screen reader lists puts it at level 4. | It sits inside a subsection that has an h3. |

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves to the error summary entry, once a failed submit shows it, then the email field, then the submit button, which a screen reader reads with the consent line as its description. Once subscribed, the form is replaced by a message with no stops. |
| `Enter` | In the field or on the submit button, submits the address. A failed check moves focus to the error summary; success replaces the form and moves focus to the success heading, unless focus had already left the form, when it stays where it is and the success is announced instead. While a submit is pending, nothing happens. On the error summary entry, focus moves to the field. |
| `Space` | On the submit button, submits as Enter does, when the key is released. On the error summary entry, which is a link, Space scrolls the page instead. In the field it types a space. |

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### A sign-up that succeeds

```tsx
const wait = (ms: number) => new Promise(resolve => window.setTimeout(resolve, ms))

const CONSENT = 'One email a month. Every one has an unsubscribe link.'

async function accept() {
  await wait(700)
}

<div className="flex w-full flex-col gap-3">
  <p className="font-body text-sm text-[var(--color-text-secondary)]">
    Demo: any address is accepted after a short wait. Nothing is sent.
  </p>
  <NewsletterForm label="Field notes by email" consent={CONSENT} onSubmit={accept} headingLevel={4} />
</div>
```

### A sign-up that fails

```tsx
const wait = (ms: number) => new Promise(resolve => window.setTimeout(resolve, ms))

async function refuse() {
  await wait(700)
  throw new Error('The demo server is switched off.')
}

<div className="flex w-full flex-col gap-3">
  <p className="font-body text-sm text-[var(--color-text-secondary)]">
    Demo: this one rejects every address, so you can see the alert, and the address you typed stays in the field.
  </p>
  <NewsletterForm
    label="Restock alerts by email"
    consent="An email when a sold-out replica is back. Nothing else."
    submitLabel="Notify me"
    busyLabel="Signing you up"
    onSubmit={refuse}
    headingLevel={4}
  />
</div>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Reject `onSubmit` when the request fails, so the form shows the alert and keeps the address. (newsletter-form#reject-on-failure)
- **MUST** · Set `headingLevel` to one below the section heading above it. (newsletter-form#heading-level-below-section)
  - Checked by: a person, with `skills/division-ds/commands/review.md` (the review checklist's "Headings" line).
- **MUST** · Paint `surface.base` on a form or an overlay itself, so its field colours never depend on what is behind it. (division-ds#form-paints-surface)
- **SHOULD** · Say in the consent line how often you write and how to stop. (newsletter-form#consent-says-how-often)
- **SHOULD** · Start the section it sits in with a heading that says what the emails are about. (newsletter-form#section-heading-says-topic)
- **SHOULD NOT** · Put network code in it, because `onSubmit` belongs to you and the form handles busy, failure and success. (newsletter-form#no-network-code)
- **SHOULD NOT** · Ask for a name, because having just one field is the point. (newsletter-form#no-name-field)
- **MUST NOT** · Pre-tick anything, or sign people up as a side effect of another form. (newsletter-form#no-pre-ticked-consent)

## Anatomy

- **Form**: Screen readers name it by the label prop. It sits on opaque surface.base, in a hairline frame with the corner crosshair.
- **Error summary**: Appears when a submit fails and takes focus. Its entry moves focus to the field. It waits for someone to try submitting: leaving the field (a blur) never brings it up on its own.
- **Email**: A FormField wrapped around an Input, set to type email, autocomplete email and required.
- **Consent**: Required. What subscribing means and how to stop. Screen readers read it as the submit button's description.
- **Submit**: A Button that keeps focus and shows it's busy while onSubmit is pending. aria-busy and aria-disabled, two ARIA attributes (Accessible Rich Internet Applications, the labels screen readers rely on), tell screen readers the same.
- **Submit error**: An alert region that is always there and gets its text when onSubmit fails. The visible message only appears then. It clears before the next try.
- **Success**: Takes the place of the form: a check icon, a heading that takes focus, and the address that was subscribed.
- **Status**: Hidden from view and present from the start. It announces the success only if focus had already left the form.
