# Division DS: feedback

> Load when a screen reports a result or a wait: a toast, an alert, progress, a spinner. Generated from AGENTS.md by `npm run agent-docs`. Edit the rules there, not here.

**Feedback.** A `Toast` confirms something the person just did and then leaves.
- **MUST** · Show a failed load as an `Alert` in the `hostile` tone with a retry, not as an `EmptyState`. (division-ds#failed-load-alert)
- **SHOULD** · Show measurable work with `Progress`, a short wait inside a control or a line of text with `Spinner`, and a busy `Button` with `loading`. (division-ds#wait-indicators)
- **MUST NOT** · Put the only copy of anything in a `Toast`, because it leaves; a message that has to stay is an `Alert` in the page. (division-ds#toast-not-only-copy)
