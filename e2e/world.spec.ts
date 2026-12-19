import { expect, test, type Page } from '@playwright/test'

let navigationCounter = 0

async function open(page: Page): Promise<void> {
  navigationCounter += 1
  await page.goto(`/?intro=0&e2e=world-${navigationCounter}#/world`, {
    waitUntil: 'domcontentloaded',
  })
  await expect
    .poll(() => page.evaluate(() => location.hash))
    .toBe('#/world')
  await expect(page.locator('.world-chapters')).toBeVisible()
}

test('the world tab opens on the atlas with three chapters and 196 countries', async ({
  page,
}) => {
  await open(page)
  await expect(
    page.locator('.arc-dial [role="tab"][aria-selected="true"]'),
  ).toHaveAttribute('data-arc-index', '9')

  await expect(page.locator('.world-chapter')).toHaveCount(3)
  await expect(
    page.locator('.world-chapter.is-current .world-chapter-name'),
  ).toHaveText('البلدان')
  await expect(page.locator('.world-chapter.is-upcoming')).toHaveCount(2)
  await expect(page.locator('.atlas-title')).toHaveText('أطلس البلدان')
  await expect(page.locator('.atlas-group')).toHaveCount(6)
  await expect(page.locator('.country-row')).toHaveCount(196)
  await expect(page.locator('.country-de').first()).toHaveText('Albanien')
})

test('search reaches a country by Arabic, German or respelled pronunciation', async ({
  page,
}) => {
  await open(page)
  const input = page.locator('input[type="search"]').first()

  await input.fill('المانيا')
  await expect(page.locator('.country-row')).toHaveCount(2)
  await expect(page.locator('.country-de').first()).toHaveText('Deutschland')
  await expect(page.locator('.country-ar').first()).toHaveText('ألمانيا')
  await expect(page.locator('.country-say').first()).toHaveText('دُويْتْشْلَانْد')

  await input.fill('بريطانيا')
  await expect(page.locator('.country-row').first().locator('.country-de')).toHaveText(
    'das Vereinigte Königreich',
  )

  await input.fill('دويتشلاند')
  await expect(page.locator('.country-de').first()).toHaveText('Deutschland')

  await input.fill('schweiz')
  await expect(page.locator('.country-de').first()).toHaveText('die Schweiz')
  await expect(page.locator('.country-art').first()).toHaveText('die')
  await expect(page.locator('.country-say').first()).toHaveText('شْفَايْتْس')

  await page.locator('.search-clear').click()
  await expect(input).toHaveValue('')
  await expect(page.locator('.world-chapters')).toBeVisible()
})

test('a continent chip narrows the atlas to its own plate', async ({ page }) => {
  await open(page)
  await expect(page.locator('.country-row')).toHaveCount(196)

  await page
    .locator('.world-chips button')
    .filter({ hasText: 'أوروبا' })
    .click()
  await expect(page.locator('.world-chips button.is-active')).toHaveText('أوروبا')
  await expect(page.locator('.world-chapters')).toHaveCount(0)
  await expect(page.locator('.section-title')).toHaveText('أوروبا')
  await expect(page.locator('.country-row')).toHaveCount(45)

  await page
    .locator('.world-chips button')
    .filter({ hasText: 'أوقيانوسيا' })
    .click()
  await expect(page.locator('.country-row')).toHaveCount(14)
  await expect(page.locator('.country-de').first()).toHaveText('Australien')
})

test('the pronunciation key opens and a miss explains itself', async ({ page }) => {
  await open(page)
  const toggle = page.locator('.world-key-toggle')
  await expect(toggle).toHaveAttribute('aria-expanded', 'false')

  await toggle.click()
  await expect(toggle).toHaveAttribute('aria-expanded', 'true')
  await expect(page.locator('#world-phonetic-key')).toBeVisible()
  await expect(page.locator('.world-key-item').first()).toContainText('ch')

  const input = page.locator('input[type="search"]').first()
  await input.fill('zzzzzz')
  await expect(page.locator('.empty h2')).toHaveText('لا دولة بهذا الاسم')

  await page
    .locator('.suggestions button')
    .filter({ hasText: 'Deutschland' })
    .click()
  await expect(page.locator('.country-de').first()).toHaveText('Deutschland')
})
