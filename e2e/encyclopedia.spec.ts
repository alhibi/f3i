import { expect, test, type Page } from '@playwright/test'

let navigationCounter = 0

async function openEncyclopedia(page: Page): Promise<void> {
  navigationCounter += 1
  await page.goto(
    `/?intro=0&e2e=enc-${navigationCounter}#/encyclopedia`,
    { waitUntil: 'domcontentloaded' },
  )
  await expect
    .poll(() => page.evaluate(() => location.hash))
    .toBe('#/encyclopedia')
  await expect(page.locator('input[type="search"]').first()).toBeVisible()
  await expect(page.locator('.enc-map')).toBeVisible()
}

async function search(page: Page, value: string) {
  const input = page.locator('input[type="search"]').first()
  await input.fill(value)
  await expect(page.locator('.enc-results')).toBeVisible()
  return input
}

async function resultBadges(page: Page): Promise<string[]> {
  return (await page.locator('.enc-entry .enc-type-badge').allTextContents()).map(
    (text) => text.trim(),
  )
}

test('relevance puts the exact headword first and the type filter keeps the query', async ({
  page,
}) => {
  await openEncyclopedia(page)
  const input = await search(page, 'Termin')
  await expect(page.locator('.enc-entry-de').first()).toHaveText('der Termin')

  await page.locator('.enc-chips button').filter({ hasText: 'مفردة' }).click()
  await expect(input).toHaveValue('Termin')
  await expect(page.locator('.enc-chips button.is-active')).toHaveText('مفردة')
  await expect(page.locator('.enc-entry-de').first()).toHaveText('der Termin')

  const badges = await resultBadges(page)
  expect(badges.length).toBeGreaterThan(0)
  expect(badges.every((badge) => badge === 'مفردة')).toBe(true)
})

test('ue/oe/ae spelling finds the umlaut entries', async ({ page }) => {
  await openEncyclopedia(page)
  const input = await search(page, 'kuendigen')
  await expect(page.locator('.enc-entry-de').first()).toHaveText('kündigen')

  await input.fill('ueber')
  // Any umlaut headword proves the fold; the exact first rank may change as
  // new über- entries enter the shelf.
  await expect(page.locator('.enc-entry-de').first()).toHaveText(/über/i)

  await input.fill('kaese')
  await expect(page.locator('.enc-entry-de').first()).toHaveText('der Käse')
})

test('a type filter narrows a search instead of resetting it', async ({ page }) => {
  await openEncyclopedia(page)
  const input = await search(page, 'Nase')

  await page
    .locator('.enc-chips button')
    .filter({ hasText: 'اصطلاحية' })
    .click()
  await expect(input).toHaveValue('Nase')
  await expect(page.locator('.enc-chips button.is-active')).toHaveText('اصطلاحية')

  const badges = await resultBadges(page)
  expect(badges.length).toBeGreaterThan(0)
  expect(badges.every((badge) => badge === 'اصطلاحية')).toBe(true)
})

test('a miss explains itself and a suggestion restores results', async ({ page }) => {
  await openEncyclopedia(page)
  await search(page, 'zzzzzz')
  await expect(page.locator('.empty h2')).toHaveText('لا مدخل بهذا البحث')

  await page
    .locator('.suggestions button')
    .filter({ hasText: 'Termin' })
    .click()
  await expect(page.locator('.enc-entry-de').first()).toHaveText('der Termin')
})

test('clearing the search returns to the map', async ({ page }) => {
  await openEncyclopedia(page)
  const input = await search(page, 'Termin')

  await page.locator('.search-clear').click()
  await expect(input).toHaveValue('')
  await expect(page.locator('.enc-map')).toBeVisible()
})

test('a failed search chunk offers a retry instead of an empty state', async ({
  page,
}) => {
  let failedOnce = false
  await page.route('**/encyclopediaSearch*', async (route) => {
    if (!failedOnce) {
      failedOnce = true
      await route.abort()
      return
    }
    await route.continue()
  })
  await openEncyclopedia(page)
  await search(page, 'Termin')
  await expect(page.locator('.enc-results .empty h2')).toHaveText(
    'تعذّر تحميل البحث',
  )
  await expect(page.locator('.enc-results .empty h2')).not.toHaveText(
    'لا مدخل بهذا البحث',
  )
  await page.getByRole('button', { name: 'إعادة المحاولة' }).click()
  await expect(page.locator('.enc-entry-de').first()).toHaveText('der Termin')
})
