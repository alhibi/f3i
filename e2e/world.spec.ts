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

test('the world tab opens on the atlas with three open chapters and 196 countries', async ({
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
  await expect(
    page.locator('.world-chapter.is-open .world-chapter-name'),
  ).toHaveText(['النباتات', 'الحيوانات'])
  await expect(page.locator('.world-chapter.is-upcoming')).toHaveCount(0)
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
  await expect(page.locator('.world-key-item')).toHaveCount(16)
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

test('the chapter rack switches to the herbarium and back', async ({ page }) => {
  await open(page)

  await page.locator('.world-chapter--plants').click()
  await expect(
    page.locator('.world-chapter.is-current .world-chapter-name'),
  ).toHaveText('النباتات')
  await expect(page.locator('.herb-title')).toHaveText('معشبة النباتات')
  await expect(page.locator('.herb-group')).toHaveCount(6)
  await expect(page.locator('.plant-row')).toHaveCount(124)
  await expect(page.locator('.plant-de').first()).toContainText('Begonie')
  await expect(page.locator('.plant-art').first()).toHaveText('die')
  await expect(page.locator('.plant-family').first()).toContainText('الفصيلة البغونية')
  await expect(page.locator('input[type="search"]').first()).toHaveAttribute(
    'placeholder',
    /نبتة/,
  )

  await page.locator('.world-chapter--countries').click()
  await expect(page.locator('.atlas-title')).toHaveText('أطلس البلدان')
  await expect(page.locator('.country-row')).toHaveCount(196)
})

test('plant search reaches a plant by Arabic, German or respelled pronunciation', async ({
  page,
}) => {
  await open(page)
  await page.locator('.world-chapter--plants').click()
  const input = page.locator('input[type="search"]').first()

  await input.fill('روز')
  await expect(page.locator('.plant-row').first().locator('.plant-de')).toContainText(
    'Rose',
  )
  await expect(page.locator('.plant-say').first()).toHaveText('رُوزِه')

  await input.fill('نعناع')
  await expect(page.locator('.plant-row').first().locator('.plant-de')).toContainText(
    'Minze',
  )

  await input.fill('stiefmuetterchen')
  await expect(page.locator('.plant-row').first().locator('.plant-de')).toContainText(
    'Stiefmütterchen',
  )

  await input.fill('zzzzzz')
  await expect(page.locator('.empty h2')).toHaveText('لا نبتة بهذا الاسم')

  await page
    .locator('.suggestions button')
    .filter({ hasText: 'Tulpe' })
    .click()
  await expect(page.locator('.plant-row').first().locator('.plant-de')).toContainText(
    'Tulpe',
  )
})

test('a plant sheet chip narrows the herbarium to its own sheet', async ({ page }) => {
  await open(page)
  await page.locator('.world-chapter--plants').click()

  await page
    .locator('.world-chips button')
    .filter({ hasText: 'الأشجار' })
    .click()
  await expect(page.locator('.world-chips button.is-active')).toHaveText('الأشجار')
  await expect(page.locator('.world-chapters')).toHaveCount(0)
  await expect(page.locator('.section-title')).toHaveText('الأشجار')
  await expect(page.locator('.eyebrow')).toHaveText('ورقة ٠٢')
  await expect(page.locator('.plant-row')).toHaveCount(24)

  await page
    .locator('.world-chips button')
    .filter({ hasText: 'نباتات الغرف' })
    .click()
  await expect(page.locator('.plant-row')).toHaveCount(16)
  await expect(page.locator('.plant-de').first()).toContainText('Aloe')
})

test('the shared pronunciation key lists the plant marks in the herbarium', async ({
  page,
}) => {
  await open(page)
  await page.locator('.world-chapter--plants').click()

  const toggle = page.locator('.world-key-toggle')
  await toggle.click()
  await expect(page.locator('#world-phonetic-key')).toHaveCount(1)
  await expect(page.locator('.world-key-item')).toHaveCount(16)
  await expect(page.locator('.world-key-grid')).toContainText('بْف')
  await expect(page.locator('.world-key-grid')).toContainText('شْت')

  await page.locator('.world-chapter--countries').click()
  await expect(page.locator('.world-key-toggle')).toHaveAttribute(
    'aria-expanded',
    'false',
  )
})

test('the chapter rack switches to the bestiary and back', async ({ page }) => {
  await open(page)
  await page.locator('.world-chapter--animals').click()
  await expect(
    page.locator('.world-chapter.is-current .world-chapter-name'),
  ).toHaveText('الحيوانات')
  await expect(page.locator('.fauna-title')).toHaveText('كتاب الحيوان')
  await expect(page.locator('.fauna-group')).toHaveCount(6)
  await expect(page.locator('.animal-row')).toHaveCount(120)
  await expect(page.locator('.animal-de').first()).toContainText('Esel')
  await expect(page.locator('.animal-art').first()).toHaveText('der')
  await expect(page.locator('.animal-family').first()).toContainText(
    'المجموعة الخيلية',
  )
  await expect(page.locator('.fauna-group-plate').first()).toHaveText('لوحة ٠١')
  await expect(page.locator('input[type="search"]').first()).toHaveAttribute(
    'placeholder',
    /حيوان/,
  )

  await page.locator('.world-chapter--countries').click()
  await expect(page.locator('.atlas-title')).toHaveText('أطلس البلدان')
  await page.locator('.world-chapter--animals').click()
  await expect(page.locator('.fauna-title')).toHaveText('كتاب الحيوان')
  await expect(page.locator('.animal-row')).toHaveCount(120)
})

test('animal search reaches an animal by Arabic, German or respelled pronunciation', async ({
  page,
}) => {
  await open(page)
  await page.locator('.world-chapter--animals').click()
  const input = page.locator('input[type="search"]').first()

  await input.fill('أسد')
  await expect(page.locator('.animal-row').first().locator('.animal-de')).toContainText(
    'Löwe',
  )
  await expect(page.locator('.animal-say').first()).toHaveText('لُوفِه')

  await input.fill('هوند')
  await expect(page.locator('.animal-row').first().locator('.animal-de')).toContainText(
    'Hund',
  )

  await input.fill('schmetterling')
  await expect(page.locator('.animal-row').first().locator('.animal-de')).toContainText(
    'Schmetterling',
  )

  await input.fill('zzzzzz')
  await expect(page.locator('.empty h2')).toHaveText('لا حيوان بهذا الاسم')

  await page
    .locator('.suggestions button')
    .filter({ hasText: 'Hund' })
    .click()
  await expect(page.locator('.animal-row').first().locator('.animal-de')).toContainText(
    'Hund',
  )
})

test('an animal plate chip narrows the bestiary and the shared key shows animal examples', async ({
  page,
}) => {
  await open(page)
  await page.locator('.world-chapter--animals').click()

  await page
    .locator('.world-chips button')
    .filter({ hasText: 'الطيور' })
    .click()
  await expect(page.locator('.world-chips button.is-active')).toHaveText('الطيور')
  await expect(page.locator('.world-chapters')).toHaveCount(0)
  await expect(page.locator('.section-title')).toHaveText('الطيور')
  await expect(page.locator('.eyebrow')).toHaveText('لوحة ٠٣')
  await expect(page.locator('.animal-row')).toHaveCount(24)
  await expect(page.locator('.animal-de').first()).toContainText('Adler')

  await page
    .locator('.world-chips button')
    .filter({ hasText: 'الحشرات واللافقاريات' })
    .click()
  await expect(page.locator('.animal-row')).toHaveCount(22)
  await expect(page.locator('.animal-de').first()).toContainText('Ameise')

  await page
    .locator('.world-chips button')
    .filter({ hasText: 'الكل' })
    .click()
  await expect(page.locator('.fauna-title')).toHaveText('كتاب الحيوان')

  const toggle = page.locator('.world-key-toggle')
  await toggle.click()
  await expect(page.locator('.world-key-item')).toHaveCount(16)
  await expect(page.locator('.world-key-grid')).toContainText('بْفِيرْد')
  await expect(page.locator('.world-key-grid')).toContainText('شْتُورْش')
  await expect(page.locator('.world-key-notes')).toContainText('Hündin')
})
