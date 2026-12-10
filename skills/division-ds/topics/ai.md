# Division DS: assistant copy

> Load when wording a chat. Generated from AGENTS.md by `npm run agent-docs`. Edit the rules there, not here.

**Assistant copy.** The interface says "Assistant"; only its own messages say "I".
- **SHOULD** · Name an assistant button by its action, such as "Summarize". (division-ds#ai-name-action)
- **SHOULD** · Say "response", not "answer". (division-ds#say-response)
- **SHOULD** · Collect response feedback with `ResponseFeedback` in `actions`. (division-ds#response-feedback)
- **SHOULD** · Mark a value the assistant filled with `aiValue` on that `Input` or `Textarea` only, where leaving it unchanged accepts it. (division-ds#ai-value)
- **MUST NOT** · Label a button "AI". (division-ds#no-ai-label)
- **MUST NOT** · Write "please" or "!" in an assistant label. (division-ds#no-please)
