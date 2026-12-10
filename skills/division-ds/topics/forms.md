# Division DS: forms and actions

> Load when a screen has a field, a form or more than one button. Generated from AGENTS.md by `npm run agent-docs`. Edit the rules there, not here.

**Forms.** `FormField` supplies the label, help and error, and keeps an `id` you pass to the
control. `useFieldErrors` holds the error state (signature in `public/docs/helpers.md`).
- **MUST** · Put `Input`, `Textarea`, `Select`, `MultiSelect` and `QuantityStepper` inside a `FormField` in a form. (division-ds#formfield-wraps-controls)
- **MUST** · Give `Switch`, `Checkbox` and `Radio` an `id` and a `<label htmlFor>`, because they are not `FormField` children. (division-ds#label-toggles)
- **MUST** · Render `ErrorSummary` at the top of a form after a failed submit and move focus to it. (division-ds#error-summary)
- **MUST** · Put a `RadioGroup` in a form inside a `<fieldset>` whose `<legend>` names it, as on the Radio page. (division-ds#radio-fieldset)
- **SHOULD** · Take a date with `DatePicker` in a `FormField`, whose value is 'YYYY-MM-DD'. (division-ds#date-picker)
- **MAY** · Leave a control repeated on every row of a list out of a `FormField`, named through its own `label` prop ("Role for Ilse Varga"). (division-ds#row-control-label)

**Buttons.**
- **MUST** · Give two or more buttons side by side a parent with a gap (`flex flex-wrap gap-3`), because buttons render inline-flex and touch without one; `DialogFooter` and `CardFooter` already are one. (division-ds#button-gap)
- **MUST** · Set `type="submit"` on the button that submits a form, because a `Button` is `type="button"` unless you say otherwise. (division-ds#submit-type)
- **MUST** · Give a busy button `loading`, not `disabled`, so it stays focusable and says it is busy. (division-ds#busy-loading)
- **SHOULD** · Say in text near a disabled button why its action is not available. (division-ds#say-why-disabled)
- **MUST NOT** · Put more than one primary (filled orange) button on a page, because the signal colour only means something when it is rare. (division-ds#one-primary)
- **MUST NOT** · Show a selected or current item in orange, because those use the neutral selected surface (`surface.selected`). (division-ds#selected-not-orange)

**Icon-only buttons.**
- **MUST** · Make a button that is only an icon an `IconButton` with its required `label`. (division-ds#icon-button-label)
- **MUST NOT** · Use a `Tooltip` in place of that label, because a tooltip adds detail and does not name the button. (division-ds#tooltip-not-label)
