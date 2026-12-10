# AuthForm

> One form with four modes: sign in, create an account, reset a password, or enter a two-step code. It's built so password managers, pasting and keyboards all just work.

- **Other names:** Login form, Sign-in form, Sign-up form
- Organism. Source: `src/components/organisms/auth-form/AuthForm.tsx`
- Rendered docs page: `/components/auth-form`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · Signing in, creating an account, resetting a password or entering a two-step code.
- **SHOULD NOT** · A newsletter sign-up. Use [NewsletterForm](newsletter-form.md) instead when the form collects only an email address for a newsletter.
- **SHOULD NOT** · Any other form, which is built from FormField controls.

## Import

```tsx
import { AuthForm } from 'src/components/organisms/auth-form/AuthForm'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `mode` | `'sign-in' \| 'create-account' \| 'reset-password' \| 'verify-code'` |  | Required. Which form shows. |
| `onSubmit` | `(values: AuthValues, mode: AuthMode) => void \| AuthErrors \| Promise<void \| AuthErrors>` |  | Required. Runs once every field passes its checks. Resolve with errors keyed by field name to show them. If it rejects, a general alert for the whole form appears, so the failure isn't lost. |
| `onModeChange` | `(mode: AuthMode) => void` |  | Offers the other modes and reports when someone switches. |
| `headingLevel` | `2 \| 3 \| 4` | `2` | Match the page's heading outline. The error summary sits one level below. The exception is 4, the lowest heading this system uses: there the summary stays an h4 (a level-4 heading) too. |
| `className` | `string` |  | Merged with the root classes. Later Tailwind utilities win. |
| `ref` | `Ref<HTMLFormElement>` |  | The form. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `headingLevel`

Which heading element the form title renders. The error summary sits one level below it, except at 4, where it stays an h4. The look stays the same at every level.

| Value | Meaning | Use when |
|---|---|---|
| `2` (default) | Renders an h2 element, so the outline a screen reader lists puts it at level 2. | It sits directly under the page title. |
| `3` | Renders an h3 element, so the outline a screen reader lists puts it at level 3. | It sits inside a section that has an h2. |
| `4` | Renders an h4 element, so the outline a screen reader lists puts it at level 4. | It sits inside a subsection that has an h3. |

## States

Conditions the component is in, set from what is happening rather than chosen for looks.

- `mode`: Which of the four forms shows. The caller owns it, usually through the route, and moves it when someone follows a switch link such as "Forgot your password?". A switch clears the last form's errors; one made through a switch link moves focus to the new heading.
  - `sign-in`: Email and password, with links to reset the password or create an account.
  - `create-account`: Name, email and a password of at least 8 characters, with a link back to sign in.
  - `reset-password`: Email only. A successful submit shows a confirmation that a reset link is on its way, without saying whether the account exists.
  - `verify-code`: One field for the 6-digit code from an authenticator app. Spaces in a pasted code are ignored.

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves through the form in order: the error summary entries, once a failed submit shows them; each field, with Show password right after the password field; the submit button; then the mode links, when onModeChange is given. The heading and the summary box take focus only when the form sends it there, never from Tab. |
| `Enter` | In a field or on the submit button, submits the form. If a field fails its check, focus moves to the error summary at the top; while a submit is pending, nothing happens. On an error summary entry, focus moves to that field. On a mode link, the form switches mode and focus moves to the new heading. On Show password, the password shows or goes back to dots, and focus stays on the button. |
| `Space` | On the submit button, Show password or a mode link, does what Enter does there, when the key is released. On an error summary entry, which is a link, it scrolls the page instead. In a field it types a space. |

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
export type AuthMode = 'sign-in' | 'create-account' | 'reset-password' | 'verify-code'
```

```ts
export type AuthField = 'name' | 'email' | 'password' | 'code'
```

```ts
export type AuthValues = Record<AuthField, string>
```

```ts
export type AuthErrors = FieldErrors<AuthField>
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Sign in, with a server error, and the other modes

```tsx
const wait = (ms: number) => new Promise(resolve => window.setTimeout(resolve, ms))

function AccountExample() {
  const [mode, setMode] = useState<AuthMode>('sign-in')
  const [signedIn, setSignedIn] = useState('')
  const submit = async (values: AuthValues, current: AuthMode) => {
    await wait(600)
    if (current === 'sign-in' && values.password !== 'hexline') {
      return { password: 'That email and password do not match.' }
    }
    if (current === 'sign-in' || current === 'create-account') setSignedIn(`Signed in as ${values.email}. This is a demo.`)
    return undefined
  }
  return (
    <div className="flex flex-col gap-3 w-full max-w-sm">
      <p className="font-body text-sm text-[var(--color-text-secondary)]">
        Demo: any email works, and the password <code className="font-mono">hexline</code> signs in.
      </p>
      <AuthForm
        mode={mode}
        onModeChange={next => {
          setMode(next)
          setSignedIn('')
        }}
        onSubmit={submit}
        headingLevel={4}
      />
      <p role="status" className="font-body text-sm text-[var(--color-text-primary)]">
        {signedIn}
      </p>
    </div>
  )
}

<AccountExample />
```

### Two-step sign-in with a code

```tsx
const wait = (ms: number) => new Promise(resolve => window.setTimeout(resolve, ms))

<AuthForm mode="verify-code" onSubmit={() => wait(600).then(() => undefined)} headingLevel={4} />
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Let password managers work: every field has its autocomplete token, and pasting is never blocked. (auth-form#let-password-managers-work)
  - Checked by: test `src/components/organisms/auth-form/AuthForm.test.tsx` ("carries the autocomplete token a password manager expects, in every mode" and "never blocks paste", over the form's own fields; a paste blocked by code around the form is not caught).
- **MUST** · Keep the reset confirmation neutral, so it never says whether an account exists. (auth-form#neutral-reset-confirmation)
  - Checked by: test `src/components/organisms/auth-form/AuthForm.test.tsx` ("confirms a reset in a status that was already on the page" pins the form's own neutral wording; an error the screen returns from `onSubmit` saying no account exists is not caught).
- **SHOULD** · Resolve `onSubmit` with errors keyed by field (a wrong password, say), so they show in the summary and at the field. (auth-form#errors-keyed-by-field)
- **SHOULD** · Expect a rejected `onSubmit` to show up as its own alert instead of failing silently, because there's no field to attach it to. (auth-form#rejection-shows-alert)
- **SHOULD NOT** · Disable the submit button while fields are empty, because the error summary says what's missing. (auth-form#no-disabled-submit-when-empty)
- **SHOULD NOT** · Validate on every keystroke. (auth-form#no-keystroke-validation)
- **SHOULD NOT** · Key an error to a field the current mode doesn't show (`name` while signing in, for example), because it's moved onto `email` with a `console.warn` that only shows in development; key it to a field the mode actually shows instead. (auth-form#no-error-on-hidden-field)
- **MUST NOT** · Add a CAPTCHA, a puzzle or a copy-paste block, because signing in must not test memory or copying by hand (WCAG success criterion 3.3.8; WCAG is the Web Content Accessibility Guidelines, the public rulebook for usable websites). (auth-form#no-captcha)

## Anatomy

- **Heading**: Names the form. Focus (the place your keyboard typing goes) moves here after a mode switch.
- **Error summary**: Shows up when a submit fails and takes focus. Each entry jumps to its field. It waits for a real submit attempt: leaving a field (a blur) never brings it up, so it can't shove aside a field someone's about to click.
- **Fields**: A FormField around each Input, with its help and error text connected to it.
- **Show password**: An icon button inside the password field that shows the typed text. It uses Input's revealable option, reports on or off through aria-pressed (ARIA, Accessible Rich Internet Applications, is a set of attributes that tell screen readers what a control is doing), and keeps the same name either way. The text hides again on submit and on a mode switch.
- **Submit**: A Button that stays focusable and shows it's busy while the caller works.
- **Confirmation**: A status line that's always on the page. Reset mode uses it.
- **Submit error**: An alert that's always present and gets its text when onSubmit rejects (the visible copy only appears then). It clears on the next submit and on a mode switch.
- **Mode links**: Shown when onModeChange is given: forgot password, create an account, back to sign in. They're buttons, since they change the form in place, but they look exactly like Link: signal text, an underline that thickens on hover, a pointer cursor and a focus ring.
