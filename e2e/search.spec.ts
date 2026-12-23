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
