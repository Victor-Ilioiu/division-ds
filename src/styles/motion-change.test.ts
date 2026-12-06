import { describe, expect, it } from 'vitest'
import { sourceFiles } from '../../scripts/lib/read-source-files.mjs'

const css = sourceFiles(['src/styles'], /^motion\.css$/)[0].text

const rule = (selector: string, from = 0) => {
  const start = css.indexOf(`${selector} {`, from)
  expect(start, selector).toBeGreaterThanOrEqual(0)
  return css.slice(start, css.indexOf('}', start) + 1)
}

describe('value switch (.anim-value-switch)', () => {
  it('steps opacity up from 0.35 to 1 and never back, so it is no flash', () => {
    expect(css).toMatch(/@keyframes value-switch \{ from \{ opacity: 0\.35; \} to \{ opacity: 1; \} \}/)
    const keyframes = css.slice(css.indexOf('@keyframes value-switch'), css.indexOf('}', css.indexOf('@keyframes value-switch')) + 30)
    expect(keyframes).not.toContain('transform')
  })

  it('runs over --duration-stepped in the M5 steps, jump-start, with the step count from --steps-arrival', () => {
    expect(css).toContain(
      '\n.anim-value-switch {\n  animation: value-switch var(--duration-stepped) steps(var(--steps-arrival), jump-start);'
    )
    // One declaration of the step count for the Button hover and the value switch alike.
    expect(css.match(/--steps-arrival: \d;/g)).toHaveLength(1)
    expect(rule('.transition-stepped,\n.anim-value-switch')).toContain('--steps-arrival: 3;')
  })

  it('has no reduced-motion override: it moves nothing, and the opacity step is what shows the change', () => {
    const media = css.match(/@media \(prefers-reduced-motion: reduce\) \{[^@]*\}/g) ?? []
    for (const block of media) expect(block).not.toContain('anim-value-switch')
  })
})
