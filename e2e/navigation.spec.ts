import { expect, test, type Page } from '@playwright/test'

let navigationCounter = 0

async function open(page: Page, hash: string): Promise<void> {
  navigationCounter += 1
  await page.goto(`/?intro=0&e2e=nav-${navigationCounter}#${hash}`, {
    waitUntil: 'domcontentloaded',
  })
  await expect.poll(() => page.evaluate(() => location.hash)).toBe(`#${hash}`)
}

async function hashOf(page: Page): Promise<string> {
  return page.evaluate(() => location.hash)
}

async function focusedKey(page: Page): Promise<string | null> {
  return page.evaluate(
    () => document.activeElement?.getAttribute('data-focus-key') ?? null,
  )
}

test('a deep link returns to its section instead of leaving the app', async ({
  page,
}) => {
  await open(page, '/verb/gehen')
  await expect(page.locator('.pyramid')).toHaveCount(0)

  await page.getByRole('button', { name: 'رجوع' }).click()

  await expect.poll(() => hashOf(page)).toBe('#/verbs')
  await expect(page.locator('.pyramid')).toBeVisible()
})

test('opening a detail moves focus into the detail', async ({ page }) => {
  await open(page, '/verbs')
  await page.locator('.verb-token[data-focus-key]').first().click()
  await expect(page.locator('.pyramid')).toHaveCount(0)

  const focus = await page.evaluate(() => {
    const active = document.activeElement as HTMLElement | null
    return {
      inMain: Boolean(active?.closest('main')),
      routeFocus: active?.hasAttribute('data-route-focus') ?? false,
      isBody: active === document.body,
    }
  })

  expect(focus.isBody).toBe(false)
  expect(focus.inMain).toBe(true)
  expect(focus.routeFocus).toBe(true)
})

test('Back puts focus back on the card that opened the detail', async ({
  page,
}) => {
  await open(page, '/verbs')
  const token = page.locator('.verb-token[data-focus-key]').first()
  const key = await token.getAttribute('data-focus-key')
  expect(key).toBeTruthy()
  await token.click()
  await expect(page.locator('.pyramid')).toHaveCount(0)

  await page.getByRole('button', { name: 'رجوع' }).click()

  await expect.poll(() => hashOf(page)).toBe('#/verbs')
  await expect.poll(() => focusedKey(page)).toBe(key)
})

test('a diacritics-only query never lists the whole verb index', async ({
  page,
}) => {
  await open(page, '/verbs')
  const input = page.locator('input[type="search"]').first()

  await input.fill('َ')
  await expect(page.locator('.pyramid')).toBeVisible()
  await expect(page.locator('.result-list')).toHaveCount(0)

  await input.fill('ـ')
  await expect(page.locator('.pyramid')).toBeVisible()
  await expect(page.locator('.result-list')).toHaveCount(0)
})

test('a tatweel-only query keeps the encyclopedia map', async ({ page }) => {
  await open(page, '/encyclopedia')
  const input = page.locator('input[type="search"]').first()

  await input.fill('ـ')
  await expect(page.locator('.enc-map')).toBeVisible()
  await expect(page.locator('.enc-results')).toHaveCount(0)
})

test('the encyclopedia announces the result count, not the whole panel', async ({
  page,
}) => {
  await open(page, '/encyclopedia')
  await page.locator('.enc-text-btn').first().click()

  const live = page.locator('.enc-results [aria-live]')
  await expect(live).toHaveCount(1)
  await expect(live).toHaveClass(/section-sub/)
})

test('the sources page is reachable and keeps an in-app back', async ({
  page,
}) => {
  await open(page, '/sources')
  await expect(page.locator('.sources-title')).toBeVisible()
  await expect(page.locator('.sources-card').first()).toBeVisible()

  await page.getByRole('button', { name: 'رجوع إلى الرئيسية' }).click()

  await expect.poll(() => hashOf(page)).toBe('#/')
  await expect(page.locator('.screen--today')).toBeVisible()
  await expect(page.locator('.today-sky')).toBeVisible()
  await expect(page.locator('.pyramid')).toHaveCount(0)
})
