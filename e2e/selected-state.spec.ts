import type { Locator, Page } from '@playwright/test'
import { applyTheme, expect, test, THEMES } from './fixtures'

/**
 * A selected, current or pressed item takes the neutral selected look, not an orange fill: the
 * `--color-surface-selected` background, primary text, and a 2px signal line. Class assertions in
 * the unit tests say what is written; these say what the browser paints, in both themes.
 *
 * Run alone: E2E_PORT=5477 npx playwright test e2e/selected-state.spec.ts
 */

type Painted = { background: string; color: string; shadow: string; bar: string | null }

/** The resolved colours of the tokens the look is made of, read off the page in its current theme. */
const tokens = (page: Page) =>
  page.evaluate(() => {
    const resolve = (name: string, property: 'backgroundColor' | 'color') => {
      const probe = document.createElement('div')
      probe.style[property] = `var(${name})`
      document.body.append(probe)
      const value = getComputedStyle(probe)[property]
      probe.remove()
      return value
    }
    return {
      selected: resolve('--color-surface-selected', 'backgroundColor'),
      signal: resolve('--color-accent-signal-indicator', 'backgroundColor'),
      signalFill: resolve('--color-accent-signal-fill', 'backgroundColor'),
      primary: resolve('--color-text-primary', 'color'),
    }
  })

/** What the element, or the child that paints its surface, looks like. `bar` is the 2px side bar
 *  some components draw as a child instead of an inset shadow. */
const paint = (target: Locator, surface?: string): Promise<Painted> =>
  target.evaluate((el, surfaceSelector) => {
    const surfaceEl = (surfaceSelector ? el.querySelector(surfaceSelector) : el) as HTMLElement
    const text = el as HTMLElement
    const bar = el.querySelector('[data-selected-indicator]')
    return {
      background: getComputedStyle(surfaceEl).backgroundColor,
      color: getComputedStyle(text).color,
      shadow: getComputedStyle(surfaceEl).boxShadow,
      bar: bar ? getComputedStyle(bar).backgroundColor : null,
    }
  }, surface)

async function expectSelectedLook(
  page: Page,
  target: Locator,
  { surface, line }: { surface?: string; line: 'underline' | 'bar' }
) {
  const want = await tokens(page)
  const got = await paint(target, surface)
  expect(got.background, 'surface').toBe(want.selected)
  expect(got.background, 'not the signal fill').not.toBe(want.signalFill)
  expect(got.background, 'not the signal indicator').not.toBe(want.signal)
  expect(got.color, 'text').toBe(want.primary)
  if (line === 'underline') {
    // computed box-shadow: "rgb(217, 62, 0) 0px -2px 0px 0px inset"
    expect(got.shadow, '2px signal underline').toContain(want.signal)
    expect(got.shadow).toMatch(/0px -2px 0px 0px inset|inset 0px -2px 0px 0px/)
  } else {
    expect(got.bar, '2px signal bar').toBe(want.signal)
  }
}

for (const theme of THEMES) {
  test.describe(`${theme} theme`, () => {
    test.beforeEach(async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' })
    })

    const open = async (page: Page, path: string) => {
      await page.goto(path)
      await page.locator('h1').first().waitFor()
      await applyTheme(page, theme)
      await page.evaluate(() => document.fonts.ready)
    }

    test('SegmentedControl: the checked segment', async ({ page }) => {
      await open(page, '/components/segmented-control')
      await expectSelectedLook(page, page.getByRole('radio', { checked: true }).first(), { line: 'underline' })
    })

    test('Pagination: the current page', async ({ page }) => {
      await open(page, '/components/pagination')
      await expectSelectedLook(page, page.locator('button[aria-current="page"]').first(), { line: 'underline' })
    })

    test('Stepper: the current marker, with the done marker quiet', async ({ page }) => {
      await open(page, '/components/stepper')
      const list = page.getByRole('list', { name: 'Progress' }).first()
      await expectSelectedLook(page, list.locator('li[aria-current="step"] span.w-7'), { line: 'underline' })
      const want = await tokens(page)
      const done = await paint(list.locator('li').first().locator('span.w-7'))
      expect(done.background, 'a done marker is the neutral selected surface, not orange').toBe(want.selected)
      expect(done.color).toBe(want.primary)
      expect(done.shadow, 'the underline is the current step only').toBe('none')
    })

    test('DatePresets: the pressed preset', async ({ page }) => {
      await open(page, '/components/date-presets')
      await expectSelectedLook(page, page.locator('button[aria-pressed="true"]').first(), { line: 'bar' })
    })

    test('TimeField: the picked time', async ({ page }) => {
      await open(page, '/components/time-field')
      await page.getByRole('button', { name: /Choose time, 2:30 PM/ }).click()
      await expectSelectedLook(page, page.locator('[role="option"][aria-selected="true"]'), { line: 'bar' })
    })

    test('Calendar: the picked day', async ({ page }) => {
      await open(page, '/components/date-picker')
      await page.getByRole('button', { name: /Choose date/ }).nth(3).click()
      const day = page.locator('td[aria-selected="true"] button').first()
      const want = await tokens(page)
      const got = await paint(day, 'span.absolute.inset-1')
      expect(got.background).toBe(want.selected)
      expect(got.shadow).toContain(want.signal)
      expect(await day.locator('span.relative').evaluate(el => getComputedStyle(el).color)).toBe(want.primary)
    })

    test('Calendar: a picked day that is also today keeps the today bar clear of the underline', async ({ page }) => {
      await open(page, '/components/date-picker')
      const today = page.locator('td button[aria-current="date"]').first()
      await today.click()
      await expect(today.locator('xpath=..')).toHaveAttribute('aria-selected', 'true')
      const marks = await today.evaluate(el => {
        const rect = (node: Element | null) => {
          const r = node!.getBoundingClientRect()
          return { top: r.top, bottom: r.bottom }
        }
        return { square: rect(el.querySelector('span.absolute.inset-1')), bar: rect(el.querySelector('span.w-3')) }
      })
      // The underline is the square's bottom 2px.
      const underlineTop = marks.square.bottom - 2
      expect(underlineTop - marks.bar.bottom, 'gap between the today bar and the underline, px').toBeGreaterThanOrEqual(2)
      expect(marks.bar.top, 'the bar stays inside the square').toBeGreaterThan(marks.square.top)
    })

    test('a repeated action is a secondary Button: Add to cart and an ApprovalRequest approve button', async ({ page }) => {
      await open(page, '/store/shop')
      const cart = page.getByRole('button', { name: /^Add to cart/ })
      expect(await cart.count()).toBeGreaterThan(1)
      for (const button of await cart.all()) {
        expect(await button.evaluate(el => el.className)).not.toContain('--component-button-primary-fill')
      }
      await open(page, '/components/approval-request')
      const approve = page.getByRole('button', { name: 'Send reorder' })
      await approve.waitFor()
      expect(await approve.evaluate(el => el.className)).not.toContain('--component-button-primary-fill')
    })

    test('the store journal: a pressed tag', async ({ page }) => {
      await open(page, '/store/journal?tag=optics')
      await expectSelectedLook(page, page.getByRole('button', { name: 'optics', pressed: true }), { line: 'underline' })
    })

    test('Halden Console: the open Assistant toggle', async ({ page }) => {
      await open(page, '/console/alerts')
      const toggle = page.getByRole('button', { name: 'Assistant', exact: true })
      await toggle.click()
      await expect(toggle).toHaveAttribute('aria-expanded', 'true')
      await expectSelectedLook(page, toggle, { line: 'underline' })
    })
  })
}

/** Pages that each hold at most one primary (filled orange) Button. */
const ONE_PRIMARY_PAGES = [
  '/store',
  '/store/account',
  '/store/ops',
  '/store/care',
  '/store/shop',
  '/store/cart',
  '/store/journal',
  '/store/about',
  '/console/assistant',
]

/** The visible primary Buttons on the page, named, whether a <button> or a link drawn as one. */
const primaryButtons = (page: Page) =>
  page.evaluate(() =>
    [...document.querySelectorAll('[class*="--component-button-primary-fill"]')]
      .filter(el => el.getClientRects().length > 0)
      .map(el => (el.getAttribute('aria-label') ?? el.textContent ?? '').trim())
  )

test.describe('one primary Button per page', () => {
  for (const path of ONE_PRIMARY_PAGES) {
    test(`${path} has at most one primary Button`, async ({ page }) => {
      await page.goto(path)
      await page.locator('h1').first().waitFor()
      await page.waitForTimeout(500)
      const found = await primaryButtons(page)
      expect(found.length, `primary Buttons on ${path}: ${found.join(', ')}`).toBeLessThanOrEqual(1)
    })
  }
})
