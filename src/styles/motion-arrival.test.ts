import { describe, expect, it } from 'vitest'
import { sourceFiles } from '../../scripts/lib/read-source-files.mjs'

const css = sourceFiles(['src/styles'], /^motion\.css$/)[0].text

const rule = (selector: string, from = 0) => {
  const start = css.indexOf(`${selector} {`, from)
  expect(start, selector).toBeGreaterThanOrEqual(0)
  return css.slice(start, css.indexOf('}', start) + 1)
}

describe('content arrival (.anim-arrive, .anim-list-in)', () => {
  it('fades opacity only, over 160ms, and moves nothing', () => {
    expect(css).toMatch(/@keyframes arrive \{ from \{ opacity: 0; \} to \{ opacity: 1; \} \}/)
    expect(rule('.anim-arrive')).toContain('animation: arrive 160ms')
    expect(rule('.anim-list-in > *')).toContain('animation: arrive 160ms')
  })

  it('puts each row of a list 40ms behind the one before, capped at 200ms', () => {
    const delays = [[2, 40], [3, 80], [4, 120], [5, 160]] as const
    for (const [child, ms] of delays) expect(rule(`.anim-list-in > :nth-child(${child})`)).toContain(`animation-delay: ${ms}ms`)
    expect(rule('.anim-list-in > :nth-child(n + 6)')).toContain('animation-delay: 200ms')
  })

  it('keeps the fade under reduced motion at 120ms, and drops every delay', () => {
    const block = css.slice(css.indexOf('.anim-arrive,\n  .anim-list-in > *'))
    const media = block.slice(0, block.indexOf('\n}\n'))
    expect(media).toContain('animation-duration: var(--duration-fast)')
    expect(media).toContain('animation-delay: 0s')
    expect(media).toContain('.anim-list-in > :nth-child(n) { animation-delay: 0s; }')
    expect(media).not.toMatch(/animation:\s*none/)
    expect(media).not.toContain('transform')
  })
})
