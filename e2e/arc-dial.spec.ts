import { expect, test, type Page } from '@playwright/test'

const PATHS = [
  '#/verbs',
  '#/adjectives',
  '#/nouns',
  '#/articles',
  '#/pronouns',
  '#/polyglot',
  '#/',
  '#/prepositions',
  '#/conjunctions',
  '#/adverbs',
  '#/encyclopedia',
  '#/world',
  '#/saved',
] as const

type HashWindow = Window & { __arcHash?: string[] }

let navigationCounter = 0

async function load(page: Page, hash = '#/articles'): Promise<void> {
  navigationCounter += 1
  await page.goto(`/?intro=0&e2e=${navigationCounter}${hash}`, {
    waitUntil: 'domcontentloaded',
  })
  await expect(page.locator('.arc-dial')).toBeVisible()
  await expect.poll(() => page.evaluate(() => location.hash)).toBe(hash)
  await expect
    .poll(() => selectedIndex(page))
    .toBe(PATHS.indexOf(hash as (typeof PATHS)[number]))
  await page.waitForTimeout(250)
}

async function selectedIndex(page: Page): Promise<number> {
  const value = await page
    .locator('.arc-dial [role="tab"][aria-selected="true"]')
    .getAttribute('data-arc-index')
  return Number(value)
}

async function expectRoute(page: Page, path: (typeof PATHS)[number]): Promise<void> {
  await expect.poll(() => page.evaluate(() => location.hash)).toBe(path)
  await expect.poll(() => selectedIndex(page)).toBe(PATHS.indexOf(path))
}

async function expectSettled(page: Page): Promise<void> {
  await expect
    .poll(() =>
      page.evaluate(
        () => !document.querySelector('.arc-dial')?.classList.contains('is-moving'),
      ),
    )
    .toBe(true)
}

async function activeItemCenter(page: Page): Promise<{ x: number; y: number }> {
  const box = await page
    .locator('.arc-dial [role="tab"][aria-selected="true"]')
    .boundingBox()
  if (!box) throw new Error('The active Arc Dial item is not visible')
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 }
}

async function expectCentered(page: Page, index: number): Promise<void> {
  await expect
    .poll(() => selectedIndex(page))
    .toBe(index)
  const center = await activeItemCenter(page)
  const expected = await page.evaluate(() => {
    const nav = document.querySelector('.arc-dial') as HTMLElement
    const arc = document.querySelector('.arc-dial__arc') as HTMLElement
    const navBox = nav.getBoundingClientRect()
    const arcBox = arc.getBoundingClientRect()
    const drop = Number.parseFloat(
      getComputedStyle(nav).getPropertyValue('--dial-icon-drop'),
    )
    return {
      x: navBox.left + navBox.width / 2,
      y: arcBox.top + drop,
    }
  })
  expect(Math.abs(center.x - expected.x)).toBeLessThan(1)
  expect(Math.abs(center.y - expected.y)).toBeLessThan(1)
}

async function dragBy(
  page: Page,
  dx: number,
  { steps = 7, stepDelay = 18, restMs = 120 } = {},
): Promise<void> {
  const origin = await activeItemCenter(page)
  await page.mouse.move(origin.x, origin.y)
  await page.mouse.down()
  for (let step = 1; step <= steps; step += 1) {
    await page.mouse.move(origin.x + (dx * step) / steps, origin.y)
    await page.waitForTimeout(stepDelay)
  }
  if (restMs > 0) await page.waitForTimeout(restMs)
  await page.mouse.up()
}

test('slow drag follows the finger and settles on the next section', async ({ page }) => {
  await load(page)

  await dragBy(page, 42)
  await expectRoute(page, '#/pronouns')
  await expectSettled(page)
  await expectCentered(page, 4)
})

test('fast fling settles at one final section with a single navigation', async ({
  page,
}) => {
  await load(page)
  await page.evaluate(() => {
    const target = window as HashWindow
    target.__arcHash = []
    window.addEventListener('hashchange', () => {
      target.__arcHash?.push(location.hash)
    })
  })

  const origin = await activeItemCenter(page)
  await page.mouse.move(origin.x, origin.y)
  await page.mouse.down()
  for (let step = 1; step <= 5; step += 1) {
    await page.mouse.move(origin.x + step * 28, origin.y)
    await page.waitForTimeout(8)
  }
  await page.mouse.up()

  await expectSettled(page)
  await page.waitForTimeout(100)
  const { hash, log } = await page.evaluate(() => {
    const target = window as HashWindow
    return { hash: location.hash, log: target.__arcHash ?? [] }
  })
  expect(log).toHaveLength(1)
  expect(hash).toBe(log[0])
  const index = await selectedIndex(page)
  expect(hash).toBe(PATHS[index])
})

test('tap centers an item and navigates once; tapping the active item is a no-op', async ({
  page,
}) => {
  await load(page)
  await page.locator('.arc-dial__item[data-arc-index="7"]').click()
  await expectRoute(page, '#/prepositions')
  await expectSettled(page)
  await expectCentered(page, 7)

  const before = await page.evaluate(() => location.hash)
  const active = await activeItemCenter(page)
  await page.mouse.click(active.x, active.y)
  await page.waitForTimeout(500)
  expect(await page.evaluate(() => location.hash)).toBe(before)
})

test('edge overscroll is rubber-banded and returns to the first section', async ({
  page,
}) => {
  await load(page, '#/verbs')
  const verbsItem = page.locator('.arc-dial__item[data-arc-index="0"]')
  const resting = await verbsItem.boundingBox()
  if (!resting) throw new Error('Verbs item is not visible')

  const origin = await activeItemCenter(page)
  await page.mouse.move(origin.x, origin.y)
  await page.mouse.down()
  for (let step = 1; step <= 6; step += 1) {
    await page.mouse.move(origin.x - step * 15, origin.y)
    await page.waitForTimeout(20)
  }
  const pulled = await verbsItem.boundingBox()
  if (!pulled) throw new Error('Verbs item disappeared while overscrolling')
  expect(Math.abs(pulled.x - resting.x)).toBeGreaterThan(8)
  expect(
    await page.evaluate(() =>
      document.querySelector('.arc-dial')?.classList.contains('is-moving'),
    ),
  ).toBe(true)

  await page.mouse.up()
  await expectSettled(page)
  await expectRoute(page, '#/verbs')
  await expectCentered(page, 0)
})

test('resize during a drag restores the dial to the current route', async ({ page }) => {
  await load(page)
  const origin = await activeItemCenter(page)
  await page.mouse.move(origin.x, origin.y)
  await page.mouse.down()
  await page.mouse.move(origin.x + 25, origin.y)
  await page.waitForTimeout(80)

  await page.setViewportSize({ width: 430, height: 900 })
  await page.waitForTimeout(800)
  await expectSettled(page)
  await expectRoute(page, '#/articles')
  await expectCentered(page, 3)
  await page.mouse.up()
})

test('deep links, back and forward keep the selected tab in sync', async ({ page }) => {
  await load(page)
  await page.evaluate(() => {
    location.hash = '/pronouns'
  })
  await expectRoute(page, '#/pronouns')

  await page.goBack()
  await expectRoute(page, '#/articles')

  await page.goForward()
  await expectRoute(page, '#/pronouns')
})

test('LTR reverses the drag mapping', async ({ page }) => {
  await load(page)
  await page.evaluate(() => {
    document.documentElement.dir = 'ltr'
  })
  await expect
    .poll(() =>
      page.evaluate(() =>
        getComputedStyle(document.querySelector('.arc-dial') as Element).direction,
      ),
    )
    .toBe('ltr')

  await dragBy(page, 42)
  await expectRoute(page, '#/nouns')
})

test('active tab is icon-only and its label lives inside the arc', async ({ page }) => {
  await load(page)
  await expect(page.locator('.arc-dial__pearl')).toHaveCount(0)
  const active = page.locator('.arc-dial [role="tab"][aria-selected="true"]')
  await expect(active.locator('svg')).toHaveCSS('color', 'rgb(131, 95, 44)')
  await expect(page.locator('.arc-dial__label')).toBeVisible()

  const bounds = await page.evaluate(() => {
    const nav = document.querySelector('.arc-dial') as HTMLElement
    const label = document.querySelector('.arc-dial__label') as HTMLElement
    const navBox = nav.getBoundingClientRect()
    const labelBox = label.getBoundingClientRect()
    return {
      navTop: navBox.top,
      navBottom: navBox.bottom,
      labelTop: labelBox.top,
      labelBottom: labelBox.bottom,
      labelWidth: labelBox.width,
      labelHeight: labelBox.height,
    }
  })
  expect(bounds.labelWidth).toBeGreaterThan(12)
  expect(bounds.labelHeight).toBeGreaterThan(10)
  expect(bounds.labelTop).toBeGreaterThan(bounds.navTop + 30)
  expect(bounds.labelBottom).toBeLessThanOrEqual(bounds.navBottom)
})

test('keyboard navigation is direction aware and supports Enter and Space', async ({
  page,
}) => {
  await load(page)
  await page.locator('.arc-dial [aria-selected="true"]').focus()
  await page.keyboard.press('ArrowLeft')
  await expectRoute(page, '#/pronouns')
  expect(
    await page
      .locator('.arc-dial__item[data-arc-index="4"]')
      .evaluate((element) => element.matches(':focus-visible')),
  ).toBe(true)

  await page.keyboard.press('Home')
  await expectRoute(page, '#/verbs')
  await page.keyboard.press('End')
  await expectRoute(page, '#/saved')

  // The Today tab sits in the middle of the bar (index 6 of 13 in RTL order:
  // six tabs after it, six before it) and opens the root screen; the new
  // five-language tab stands right beside it at index 5.
  await page.locator('.arc-dial__item[data-arc-index="5"]').focus()
  await page.keyboard.press('Enter')
  await expectRoute(page, '#/polyglot')
  await expect(page.locator('.screen--polyglot')).toBeVisible()

  await page.locator('.arc-dial__item[data-arc-index="6"]').focus()
  await page.keyboard.press('Enter')
  await expectRoute(page, '#/')
  await expect(page.locator('.screen--today')).toBeVisible()

  await page.locator('.arc-dial__item[data-arc-index="7"]').focus()
  await page.keyboard.press('Enter')
  await expectRoute(page, '#/prepositions')

  await page.locator('.arc-dial__item[data-arc-index="8"]').focus()
  await page.keyboard.press('Space')
  await expectRoute(page, '#/conjunctions')
})

test('editing focus hides the dial and restores it when the field blurs', async ({
  page,
}) => {
  await load(page)
  const search = page.locator('input[type="search"]').first()
  await search.focus()
  await expect(page.locator('.arc-dial')).toHaveClass(/is-keyboard-open/)
  await expect(page.locator('.arc-dial')).toHaveCSS('opacity', '0')

  await search.blur()
  await expect
    .poll(async () =>
      page.evaluate(() =>
        document.querySelector('.arc-dial')?.classList.contains('is-keyboard-open'),
      ),
    )
    .toBe(false)
  await expect(page.locator('.arc-dial')).toHaveCSS('opacity', '1')
})

test('H toggles haptics without leaving the keyboard flow', async ({ page }) => {
  // Desktop Firefox and WebKit do not expose the Vibration API; provide a
  // harmless stub so the keyboard toggle itself is tested in every browser.
  await page.addInitScript(() => {
    if (typeof navigator.vibrate !== 'function') {
      Object.defineProperty(Navigator.prototype, 'vibrate', {
        value: () => true,
        configurable: true,
      })
    }
  })
  await load(page)
  await page.locator('.arc-dial [aria-selected="true"]').focus()
  const before = await page.locator('.arc-dial').getAttribute('data-haptics')
  await page.keyboard.press('h')
  const after = await page.locator('.arc-dial').getAttribute('data-haptics')
  expect(after).not.toBe(before)
  expect(await page.evaluate(() => localStorage.getItem('f3i:arc-dial-haptics'))).toBe(
    after === 'on' ? 'on' : 'off',
  )
})

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' })

  test('a tap still navigates directly without a spring', async ({ page }) => {
    await load(page)
    await page.locator('.arc-dial__item[data-arc-index="7"]').click()
    await expectRoute(page, '#/prepositions')
    await expectSettled(page)
  })
})
