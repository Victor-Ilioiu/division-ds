# Division DS: colour roles

> Load when choosing an accent, the text on a fill, or a status colour. Generated from AGENTS.md by `npm run agent-docs`. Edit the rules there, not here.

**Fill, text, ink.** Each accent has three roles: `accent.<state>.fill` is a solid block,
`accent.<state>.ink` is the text on that block, and `accent.<state>.text` is coloured text on a
normal surface.
- **MUST** · Put `accent.<state>.ink` on `accent.<state>.fill`, and `accent.<state>.text` only on a normal surface. (division-ds#ink-on-fill)
- **MUST NOT** · Put `text.primary` on a fill. (division-ds#no-primary-text-on-fill)

**Status tones.** `ok` done or healthy; `warning` degraded or needs attention; `hostile` failed
or destructive; `info` in progress or neutral news; `signal` brand emphasis (a sale, the
selected thing); `neutral` inactive.
- **MUST** · Pair every status colour with a word, because colour alone is not a status. (division-ds#status-with-word)
- **SHOULD** · Pick a status tone by what it means, not by the colour you want. (division-ds#tone-by-meaning)
