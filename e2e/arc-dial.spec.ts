import { expect, test, type Page } from '@playwright/test'

const PATHS = [
  '#/',
  '#/adjectives',
  '#/nouns',
  '#/articles',
  '#/pronouns',
  '#/prepositions',
  '#/conjunctions',
  '#/adverbs',
  '#/encyclopedia',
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

async function pearlCenter(page: Page): Promise<{ x: number; y: number }> {
  const box = await page.locator('.arc-dial__pearl').boundingBox()
  if (!box) throw new Error('The Arc Dial pearl is not visible')
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 }
}

async function expectCentered(page: Page, index: number): Promise<void> {
  const pearl = await pearlCenter(page)
  const item = await page
    .locator(`.arc-dial__item[data-arc-index="${index}"]`)
    .boundingBox()
  if (!item) throw new Error(`Arc Dial item ${index} is not visible`)
  expect(Math.abs(pearl.x - (item.x + item.width / 2))).toBeLessThan(1)
  expect(Math.abs(pearl.y - (item.y + item.height / 2))).toBeLessThan(1)
}

async function dragBy(
  page: Page,
  dx: number,
  { steps = 7, stepDelay = 18, restMs = 120 } = {},
): Promise<void> {
  const pearl = await pearlCenter(page)
  await page.mouse.move(pearl.x, pearl.y)
  await page.mouse.down()
  for (let step = 1; step <= steps; step += 1) {
    await page.mouse.move(pearl.x + (dx * step) / steps, pearl.y)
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

  const pearl = await pearlCenter(page)
  await page.mouse.move(pearl.x, pearl.y)
  await page.mouse.down()
  for (let step = 1; step <= 5; step += 1) {
    await page.mouse.move(pearl.x + step * 28, pearl.y)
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

test('tap centers an item and navigates once; tapping the active pearl is a no-op', async ({
  page,
}) => {
  await load(page)
  await page.locator('.arc-dial__item[data-arc-index="5"]').click()
  await expectRoute(page, '#/prepositions')
  await expectSettled(page)
  await expectCentered(page, 5)

  const before = await page.evaluate(() => location.hash)
  const pearl = await pearlCenter(page)
  await page.mouse.click(pearl.x, pearl.y)
  await page.waitForTimeout(500)
  expect(await page.evaluate(() => location.hash)).toBe(before)
})

test('edge overscroll is rubber-banded and returns to the first section', async ({
  page,
}) => {
  await load(page, '#/')
  const homeItem = page.locator('.arc-dial__item[data-arc-index="0"]')
  const resting = await homeItem.boundingBox()
  if (!resting) throw new Error('Home item is not visible')

  const pearl = await pearlCenter(page)
  await page.mouse.move(pearl.x, pearl.y)
  await page.mouse.down()
  for (let step = 1; step <= 6; step += 1) {
    await page.mouse.move(pearl.x - step * 15, pearl.y)
    await page.waitForTimeout(20)
  }
  const pulled = await homeItem.boundingBox()
  if (!pulled) throw new Error('Home item disappeared while overscrolling')
  expect(Math.abs(pulled.x - resting.x)).toBeGreaterThan(8)
  expect(
    await page.evaluate(() =>
      document.querySelector('.arc-dial')?.classList.contains('is-moving'),
    ),
  ).toBe(true)

  await page.mouse.up()
  await expectSettled(page)
  await expectRoute(page, '#/')
  await expectCentered(page, 0)
})

test('resize during a drag restores the dial to the current route', async ({ page }) => {
  await load(page)
  const pearl = await pearlCenter(page)
  await page.mouse.move(pearl.x, pearl.y)
  await page.mouse.down()
  await page.mouse.move(pearl.x + 25, pearl.y)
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
  await expectRoute(page, '#/')
  await page.keyboard.press('End')
  await expectRoute(page, '#/saved')

  await page.locator('.arc-dial__item[data-arc-index="5"]').focus()
  await page.keyboard.press('Enter')
  await expectRoute(page, '#/prepositions')

  await page.locator('.arc-dial__item[data-arc-index="6"]').focus()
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
    await page.locator('.arc-dial__item[data-arc-index="5"]').click()
    await expectRoute(page, '#/prepositions')
    await expectSettled(page)
  })
})
