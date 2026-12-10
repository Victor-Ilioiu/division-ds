// The five consumer gates over one file's text, as data. `division-ds check` runs it per file
// on disk; the MCP server's `validate_code` runs it on a snippet an agent passes in. One function,
// so the two can never disagree about what a finding is.
import { findAiCopyViolations, formatAiCopyViolation } from './ai-copy.mjs'
import { findViolations as buttonSpacing, formatViolation as formatButtonSpacing, RULE_ADDRESS as BUTTON_GAP } from './button-spacing.mjs'
import { findInlineViolations, formatInlineViolation } from './host-inline.mjs'
import { findPropViolations, formatPropViolation } from './props-validator.mjs'
import { findViolations as tokenDiscipline, formatViolation as formatTokenDiscipline } from './token-discipline.mjs'

export const BUTTON_SPACING_FIX =
  'Wrap the buttons in one parent with a flex/grid class and a gap- utility (flex flex-wrap items-center gap-3), and move any margin from the buttons onto it.'

/** A stylesheet with the value of every declaration of a real token blanked, newlines kept so line
 *  numbers hold. Setting a token is how a project themes the system (the theme builder writes
 *  exactly that into index.css), so a literal colour there is the point; anywhere else in the file,
 *  or on a custom property the system does not have, it is reported as in any other file. */
export function blankTokenOverrides(text, tokenNames) {
  const known = new Set(tokenNames)
  return text.replace(/(--[a-z0-9-]+)(\s*:)([^;}]*)/g, (match, name, colon, value) =>
    // The var() references stay, so a token set from a name that does not exist is still caught.
    known.has(name) ? name + colon + value.replace(/var\([^)]*\)|[^\n]/g, part => (part.length > 1 ? part : ' ')) : match
  )
}

/** Every finding in `text`. `path` decides which gates apply (button spacing and AI copy need JSX) and is
 *  echoed into each finding. `index` is buildIndex(manifest); `tokenNames` the token names.
 *  `address` is the rule a finding breaks (`division-ds#button-gap`), so the reader can look it up
 *  in public/manifest/rules.json or on a component page; a props finding that breaks only a
 *  component's prop contract has none, and its fix names the component page instead. */
export function checkText(text, path, index, tokenNames) {
  const findings = []
  if (/\.css$/.test(path)) text = blankTokenOverrides(text, tokenNames)
  for (const v of tokenDiscipline(text, path, tokenNames)) {
    findings.push({ gate: 'token-discipline', path, line: v.line, rule: v.rule, address: v.address, found: v.found, fix: v.fix, text: formatTokenDiscipline(v) })
  }
  if (/\.[jt]sx$/.test(path)) {
    for (const v of buttonSpacing(text, path)) {
      findings.push({
        gate: 'button-spacing',
        path,
        line: v.line,
        column: v.column,
        rule: 'touching-buttons',
        address: BUTTON_GAP,
        found: `<${v.tag}> with ${v.count} button-like children`,
        fix: BUTTON_SPACING_FIX,
        text: formatButtonSpacing({ ...v, file: path }),
      })
    }
    for (const v of findInlineViolations(text)) {
      findings.push({ gate: 'host-inline', path, line: v.line, column: v.column, rule: v.rule, found: v.found, fix: v.fix, text: formatInlineViolation(v, path) })
    }
    for (const v of findAiCopyViolations(text, path)) {
      findings.push({ gate: 'ai-copy', path, line: v.line, column: v.column, rule: v.rule, address: v.address, found: v.found, fix: v.fix, text: formatAiCopyViolation(v) })
    }
  }
  for (const v of findPropViolations(text, path, index)) {
    findings.push({ gate: 'props', path, line: v.line, column: v.column, rule: v.rule, ...(v.address ? { address: v.address } : {}), found: v.found, fix: v.fix, text: formatPropViolation(v) })
  }
  return findings
}
