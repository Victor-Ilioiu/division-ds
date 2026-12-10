# Division DS: overlays

> Load when adding a Dialog, an AlertDialog or a Sheet. Generated from AGENTS.md by `npm run agent-docs`. Edit the rules there, not here.

**Overlays.**
- **MUST** · Confirm a destructive action in an `AlertDialog`, not a `Dialog`. (division-ds#destructive-alert-dialog)
- **SHOULD** · Use a `Dialog` for a task on top of the page, and a `Sheet` for filters, navigation on a narrow screen or one item's detail beside a list. (division-ds#dialog-or-sheet)
- **SHOULD** · Put a dialog's actions in `DialogFooter`. (division-ds#dialog-footer)
- **MUST NOT** · Open a dialog from a dialog or a sheet from a sheet. (division-ds#no-stacked-overlays)
- **MUST NOT** · Open a dialog or a sheet from a `DropdownMenu` item, because the item is gone by the time the overlay closes, so focus has nowhere to go. (division-ds#no-overlay-from-menu)
