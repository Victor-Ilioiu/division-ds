import { test, expect } from './fixtures'
import type { Page } from '@playwright/test'

/**
 * A Button's focus wrapper is exactly as tall as the button inside it.
 *
 * The bug: `.bevel-focus-wrap` was `inline-block`, so the button sat on a text baseline inside a
 * line box and the wrapper came out 36.5px tall around a 32px `sm` button. In a flex row of a
 * `sm` Input and `sm` Buttons the buttons stood about 2px above the input, and the consumer had
 * to add `align-top`. Layout only exists in a real browser, so this cannot be a unit test.
 */

type Box = { top: number; height: number }

const box = (page: Page, selector: string) =>
  page.evaluate((sel): Box[] => {
    return [...document.querySelectorAll(sel)].map(el => {
      const r = el.getBoundingClientRect()
      return { top: r.top, height: r.height }
    })
  }, selector)

/** The wrapper's old height came from the text metrics around it, so the row is checked in the
 *  docs' own type and in a looser, larger one, the way a consumer's page differs. */
for (const [name, rowStyle] of [
  ['the docs type', ''],
  ['18px text on a 1.75 line height', 'font-size:18px;line-height:1.75'],
] as const) {
  test(`a row of a sm Input and sm Buttons shares one top and one height (${name})`, async ({ page }) => {
    await page.goto('/components/button')
    const row = page.getByTestId('field-row')
    await row.waitFor()
    await page.evaluate(() => document.fonts.ready)
    await row.evaluate((el, style) => el.setAttribute('style', style), rowStyle)

    const input = (await box(page, '[data-testid="field-row"] input'))[0]
    const wrappers = await box(page, '[data-testid="field-row"] .bevel-focus-wrap')
    const buttons = await box(page, '[data-testid="field-row"] button')
    expect(wrappers).toHaveLength(3)
    expect(buttons).toHaveLength(3)

    expect(input.height).toBeGreaterThan(0)
    for (const control of [...wrappers, ...buttons]) {
      expect(Math.abs(control.top - input.top), 'top edge against the input, px').toBeLessThanOrEqual(1)
      expect(Math.abs(control.height - input.height), 'height against the input, px').toBeLessThanOrEqual(1)
    }
  })
}

for (const [path, selector] of [
  ['/components/button', '.bevel-focus-wrap:has(> button)'],
  ['/components/icon-button', '.bevel-focus-wrap:has(> button)'],
] as const) {
  test(`${path}: every wrapper is exactly its button's height, at every size`, async ({ page }) => {
    await page.goto(path)
    // The docs page is a lazy chunk: the site header's own three buttons are there first.
    await expect.poll(() => page.locator(selector).count()).toBeGreaterThan(6)
    await page.evaluate(() => document.fonts.ready)
    const pairs = await page.evaluate(sel => {
      return [...document.querySelectorAll(sel)]
        // The link variant lives in a sentence and wraps; it has no fixed height to match.
        .filter(w => !w.classList.contains('max-w-full'))
        .map(w => ({
          wrapper: w.getBoundingClientRect().height,
          button: w.querySelector('button')!.getBoundingClientRect().height,
        }))
    }, selector)
    expect(pairs.length).toBeGreaterThan(6)
    for (const { wrapper, button } of pairs) expect(Math.abs(wrapper - button)).toBeLessThanOrEqual(0.5)
  })
}

/** Every size of Button and of IconButton, each in its own docs example. */
const RING_CASES = [
  ...['xs', 'sm', 'md', 'lg'].map((size, nth) => ({ name: `Button ${size}`, path: '/components/button', nth })),
  ...['sm', 'md', 'lg'].map((size, nth) => ({ name: `IconButton ${size}`, path: '/components/icon-button', nth })),
]

for (const { name, path, nth } of RING_CASES) {
  test(`the focus ring and the reticle still paint on the wrapper: ${name}`, async ({ page }) => {
    await page.goto(path)
    const sizes = page.locator('h3', { hasText: /^Sizes$/ }).locator('xpath=following-sibling::*[1]')
    const button = sizes.getByRole('button').nth(nth)
    await button.waitFor()
    await page.evaluate(() => document.fonts.ready)
    await button.focus()
    await page.keyboard.press('Shift+Tab')
    await page.keyboard.press('Tab')
    const ring = await button.locator('..').evaluate(el => getComputedStyle(el).outlineColor)
    expect(ring, 'keyboard focus ring colour').not.toBe('rgba(0, 0, 0, 0)')

    await page.mouse.move(0, 0)
    await button.hover()
    await page.waitForTimeout(400)
    const reticle = await button.locator('..').evaluate(el => getComputedStyle(el, '::before').opacity)
    expect(Number(reticle), 'reticle opacity while hovered').toBe(1)
  })
}

test('a fullWidth Button stretches to its column', async ({ page }) => {
  await page.goto('/components/button')
  const full = page.locator('h3', { hasText: /^Full width$/ }).locator('xpath=following-sibling::*[1]').getByRole('button')
  await full.waitFor()
  const widths = await full.evaluate(el => ({
    column: el.closest('.w-80')!.getBoundingClientRect().width,
    wrapper: el.parentElement!.getBoundingClientRect().width,
    button: el.getBoundingClientRect().width,
  }))
  expect(widths.wrapper).toBeCloseTo(widths.column, 0)
  expect(widths.button).toBeCloseTo(widths.column, 0)
})

test('a link-variant Button stays the height of its text in a row that stretches its items', async ({ page }) => {
  await page.goto('/components/button')
  const link = page.locator('.bevel-focus-wrap.no-reticle').first()
  await link.waitFor()
  await page.evaluate(() => document.fonts.ready)
  const heights = await link.evaluate(el => {
    const wrapper = el.cloneNode(true) as HTMLElement
    const row = document.createElement('div')
    row.style.cssText = 'display:flex;gap:12px;position:fixed;top:0;left:0;background:#fff;z-index:99999'
    const tall = document.createElement('div')
    tall.style.cssText = 'width:40px;height:80px'
    row.append(tall, wrapper)
    document.body.append(row)
    const measure = () => ({
      wrapper: wrapper.getBoundingClientRect().height,
      button: wrapper.querySelector('button')!.getBoundingClientRect().height,
    })
    const stretching = measure()
    row.style.alignItems = 'center'
    const centred = { ...measure(), top: wrapper.getBoundingClientRect().top }
    row.remove()
    return { stretching, centred }
  })
  expect(heights.stretching.wrapper, 'wrapper in a stretching row, px').toBeLessThan(40)
  expect(heights.stretching.button, 'button in a stretching row, px').toBeLessThan(40)
  // items-center on the row still centres it against the 80px sibling.
  expect(heights.centred.top).toBeGreaterThan(20)
})
