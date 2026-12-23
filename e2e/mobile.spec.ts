import { expect, test, type Page } from '@playwright/test'

// Device-level checks: the 320px-wide viewport is the narrowest supported
// phone width, and the project itself runs as a touch Pixel 7.

let mobileCounter = 0

async function open(page: Page, hash: string): Promise<void> {
  mobileCounter += 1
  await page.goto(`/?intro=0&e2e=mobile-${mobileCounter}#${hash}`, {
    waitUntil: 'domcontentloaded',
  })
  await expect.poll(() => page.evaluate(() => location.hash)).toBe(`#${hash}`)
}

async function expectFits(page: Page, label: string): Promise<void> {
  const metrics = await page.evaluate(() => {
    const width = window.innerWidth
    const vertical = Array.from(
      document.querySelectorAll<HTMLElement>(
        '.home-scroll, .today-scroll, .detail-scroll, .saved-scroll',
      ),
    ).map((element) => ({
      className: element.className,
      clientWidth: element.clientWidth,
      scrollWidth: element.scrollWidth,
    }))
    return {
      innerWidth: width,
      documentScrollWidth: document.documentElement.scrollWidth,
      bodyScrollWidth: document.body.scrollWidth,
      vertical,
    }
  })
  expect(
    metrics.documentScrollWidth,
    `${label}: document overflows horizontally`,
  ).toBeLessThanOrEqual(metrics.innerWidth + 1)
  expect(
    metrics.bodyScrollWidth,
    `${label}: body overflows horizontally`,
  ).toBeLessThanOrEqual(metrics.innerWidth + 1)
  for (const element of metrics.vertical) {
    expect(
      element.scrollWidth,
      `${label}: ${element.className} overflows horizontally`,
    ).toBeLessThanOrEqual(element.clientWidth + 1)
  }
}

async function expectInsideViewport(page: Page, selector: string, label: string) {
  const box = await page.locator(selector).first().boundingBox()
  expect(box, `${label}: no bounding box`).not.toBeNull()
  const viewport = page.viewportSize()
  expect(viewport).not.toBeNull()
  expect(box!.x, `${label}: left edge`).toBeGreaterThanOrEqual(-1)
  expect(box!.x + box!.width, `${label}: right edge`).toBeLessThanOrEqual(
    viewport!.width + 1,
  )
}

test('a 320px phone fits the home, history, search, encyclopedia and detail screens', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 640 })
  await open(page, '/verbs')
  await expect(page.locator('.screen--verbs .pyramid')).toBeVisible()
  await expectFits(page, 'home')

  // Search history panel fits and its chips are tappable.
  const input = page.locator('input[type="search"]').first()
  await input.focus()
  const history = page.locator('.search-history')
  await expect(history).toBeVisible()
  await expectInsideViewport(page, '.search-history', 'history panel')
  await expectFits(page, 'home with history')

  await input.fill('gehen')
  const homeResult = page
    .locator('.result-list [data-focus-key^="verb:"]')
    .filter({ hasText: 'gehen' })
    .first()
  await expect(homeResult).toBeVisible()
  await expectFits(page, 'home results')
  await homeResult.click()
  await expect(page.locator('.screen--detail')).toBeVisible()
  // A verb search result jumps to the matched form and opens the form lens.
  const lens = page.locator('.sheet-layer.is-open')
  await expect(lens).toBeVisible()
  await expectInsideViewport(page, '.sheet-layer.is-open .sheet', 'form lens sheet')
  await page.keyboard.press('Escape')
  await expect(page.locator('.sheet-layer')).toHaveCount(0)
  await expectFits(page, 'verb detail')

  await page.getByRole('button', { name: 'رجوع' }).click()
  await expect(page.locator('.screen--verbs')).toBeVisible()
  await page.getByRole('button', { name: 'مسح البحث' }).click()
  await expect(page.locator('.screen--verbs .pyramid')).toBeVisible()
  const chip = page.locator('.search-history-chip').filter({ hasText: 'gehen' })
  await expect(chip).toBeVisible()
  const chipBox = await chip.boundingBox()
  expect(chipBox!.height).toBeGreaterThanOrEqual(32)

  // Encyclopedia index, results, entry detail and scenario screens.
  await open(page, '/encyclopedia')
  await expect(page.locator('.enc-map')).toBeVisible()
  await expectFits(page, 'encyclopedia map')
  const encInput = page.locator('input[type="search"]').first()
  await encInput.fill('Termin')
  const entry = page.locator('.enc-entry-list .enc-entry').first()
  await expect(entry).toBeVisible()
  await expect(page.locator('.enc-entry-de').first()).toHaveText('der Termin')
  await expectFits(page, 'encyclopedia results')
  await entry.click()
  await expect(page.locator('.screen--enc-detail')).toBeVisible()
  await expect(page.locator('.enc-title')).toHaveText('der Termin')
  await expectFits(page, 'encyclopedia entry detail')
  await page.getByRole('button', { name: 'رجوع إلى الموسوعة' }).click()
  await expect(page.locator('.enc-results')).toBeVisible()

  await page.locator('.enc-view-switch button').filter({ hasText: 'المواقف' }).click()
  await expect(page.locator('.enc-scene').first()).toBeVisible()
  await expectFits(page, 'encyclopedia scenarios')
  await page.locator('.enc-scene').first().click()
  await expect(page.locator('.screen--enc-scene')).toBeVisible()
  await expectFits(page, 'scenario detail')
})

test('a touch phone keeps inputs readable and controls reachable in the history flow', async ({
  page,
}) => {
  await open(page, '/verbs')
  await expect(page.locator('.screen--verbs .pyramid')).toBeVisible()
  await expectFits(page, 'touch home')

  const touch = await page.evaluate(() => ({
    maxTouchPoints: navigator.maxTouchPoints,
    coarse: window.matchMedia('(pointer: coarse)').matches,
  }))
  expect(touch.maxTouchPoints).toBeGreaterThan(0)

  const input = page.locator('input[type="search"]').first()
  const fontSize = await input.evaluate(
    (element) => parseFloat(getComputedStyle(element).fontSize),
  )
  // 16px or more stops mobile Safari from zooming into the field on focus.
  expect(fontSize).toBeGreaterThanOrEqual(16)

  await input.focus()
  await expectInsideViewport(page, '.search-history', 'history panel')
  await input.fill('laufen')
  await expect(
    page.locator('.result-list [data-focus-key^="verb:"]').filter({ hasText: 'laufen' }).first(),
  ).toBeVisible()
  await page.waitForTimeout(900)
  await page.getByRole('button', { name: 'مسح البحث' }).click()
  const chip = page.locator('.search-history-chip').filter({ hasText: 'laufen' })
  await expect(chip).toBeVisible()
  const chipBox = await chip.boundingBox()
  expect(chipBox!.height).toBeGreaterThanOrEqual(32)
  await chip.tap()
  await expect(input).toHaveValue('laufen')

  const toggle = page.locator('.search-history-toggle')
  await page.getByRole('button', { name: 'مسح البحث' }).click()
  await expect(toggle).toBeVisible()
  const toggleBox = await toggle.boundingBox()
  expect(toggleBox!.height).toBeGreaterThanOrEqual(32)
  await toggle.tap()
  await expect(toggle).toHaveText('تشغيل الحفظ')
  await expect(page.locator('.search-history-chip')).toHaveCount(0)
})
