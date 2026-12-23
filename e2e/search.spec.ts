import { expect, test, type Page } from '@playwright/test'

let searchCounter = 0

async function open(page: Page, hash: string): Promise<void> {
  searchCounter += 1
  await page.goto(`/?intro=0&e2e=search-${searchCounter}#${hash}`, {
    waitUntil: 'domcontentloaded',
  })
  await expect.poll(() => page.evaluate(() => location.hash)).toBe(`#${hash}`)
}

test('a conjugated verb form finds its verb', async ({ page }) => {
  await open(page, '/verbs')
  await page.locator('input[type="search"]').first().fill('ging')

  const first = page.locator('.result-list [data-focus-key^="verb:"]').first()
  await expect(first).toBeVisible()
  await expect(first).toContainText('gehen')
})

test('the Arabic article does not block a noun', async ({ page }) => {
  await open(page, '/nouns')
  await page.locator('input[type="search"]').first().fill('الموعد')

  const first = page.locator('.result-list [data-focus-key^="noun:"]').first()
  await expect(first).toBeVisible()
  await expect(first).toContainText('Termin')
})

test('an Arabic gloss ranks its own entry above example matches', async ({
  page,
}) => {
  await open(page, '/encyclopedia')
  await page.locator('input[type="search"]').first().fill('الموعد')

  const first = page.locator('.enc-entry-list .enc-entry').first()
  await expect(first).toBeVisible()
  await expect(first).toContainText('Termin')
})

test('local search history records a query, reuses it and clears it', async ({
  page,
}) => {
  await open(page, '/verbs')
  const input = page.locator('input[type="search"]').first()
  await input.focus()
  await expect(page.locator('.search-history')).toBeVisible()
  await expect(page.locator('.search-history-empty')).toContainText(
    'ستظهر هنا آخر عمليات البحث',
  )

  await input.fill('Termin')
  await expect(page.locator('.search-history')).toHaveCount(0)
  await expect(
    page.locator('.result-list [data-focus-key^="verb:"], .result-list [data-focus-key^="noun:"]').first(),
  ).toBeVisible()

  // Wait for the typing pause, then clear the query so the panel returns.
  await page.waitForTimeout(900)
  await page.getByRole('button', { name: 'مسح البحث' }).click()
  await expect(input).toHaveValue('')
  const chip = page.locator('.search-history-chip').filter({ hasText: 'Termin' })
  await expect(chip).toBeVisible()
  await expect(chip).toHaveAttribute('dir', 'auto')

  await chip.click()
  await expect(input).toHaveValue('Termin')
  await expect(
    page.locator('.global-list .global-row-main').filter({ hasText: 'Termin' }).first(),
  ).toBeVisible()

  await page.getByRole('button', { name: 'مسح البحث' }).click()
  await input.focus()
  await expect(chip).toBeVisible()
  await page.getByRole('button', { name: 'مسح السجل' }).click()
  await expect(page.locator('.search-history-chip')).toHaveCount(0)
  await expect(page.locator('.search-history-empty')).toBeVisible()
})

test('search history survives a reload and turning it off hides and stops it', async ({
  page,
}) => {
  await open(page, '/verbs')
  const input = page.locator('input[type="search"]').first()
  await input.focus()
  await input.fill('gehen')
  await expect(page.locator('.result-list [data-focus-key^="verb:"]').first()).toBeVisible()
  await page.waitForTimeout(900)
  await page.getByRole('button', { name: 'مسح البحث' }).click()
  await expect(page.locator('.search-history-chip').filter({ hasText: 'gehen' })).toBeVisible()

  await page.reload({ waitUntil: 'domcontentloaded' })
  await expect(page.locator('.screen--verbs')).toBeVisible()
  await page.locator('input[type="search"]').first().focus()
  await expect(page.locator('.search-history-chip').filter({ hasText: 'gehen' })).toBeVisible()

  const toggle = page.locator('.search-history-toggle')
  await expect(toggle).toHaveText('إيقاف الحفظ')
  await toggle.click()
  await expect(toggle).toHaveText('تشغيل الحفظ')
  await expect(page.locator('.search-history-chip')).toHaveCount(0)
  await expect(page.locator('.search-history-empty')).toContainText('سجل البحث متوقف')

  // A new query while off must not be recorded, and the stored list stays empty.
  await page.locator('input[type="search"]').first().fill('laufen')
  await expect(page.locator('.result-list [data-focus-key^="verb:"]').first()).toBeVisible()
  await page.waitForTimeout(900)
  await page.getByRole('button', { name: 'مسح البحث' }).click()
  await expect(page.locator('.search-history-chip')).toHaveCount(0)

  await page.reload({ waitUntil: 'domcontentloaded' })
  await expect(page.locator('.screen--verbs')).toBeVisible()
  await page.locator('input[type="search"]').first().focus()
  await expect(page.locator('.search-history-toggle')).toHaveText('تشغيل الحفظ')
  await page.locator('.search-history-toggle').click()
  await expect(page.locator('.search-history-empty')).toContainText('ستظهر هنا آخر عمليات البحث')
})
