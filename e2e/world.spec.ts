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

test('the world tab opens on the atlas with twenty open sections and 196 countries', async ({
  page,
}) => {
  await open(page)
  await expect(
    page.locator('.arc-dial [role="tab"][aria-selected="true"]'),
  ).toHaveAttribute('data-arc-index', '10')

  await expect(page.locator('.world-chapter')).toHaveCount(20)
  await expect(
    page.locator('.world-chapter.is-current .world-chapter-name'),
  ).toHaveText('البلدان')
  await expect(page.locator('.world-chapter.is-open')).toHaveCount(19)
  await expect(
    page.locator('.world-chapter.is-open .world-chapter-name').nth(0),
  ).toHaveText('النباتات')
  await expect(
    page.locator('.world-chapter.is-open .world-chapter-name').nth(1),
  ).toHaveText('الحيوانات')
  await expect(
    page.locator('.world-chapter--timeMeasure .world-chapter-name'),
  ).toHaveText('الزمن والتقويم والقياسات')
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

const TOPIC_SECTIONS: [string, string, number][] = [
  ['geography', 'الجغرافيا والتضاريس', 24],
  ['weather', 'الطقس والظواهر الطبيعية', 26],
  ['minerals', 'المعادن والصخور والأحجار الكريمة', 27],
  ['fungiMicrobes', 'الفطريات والكائنات الدقيقة', 23],
  ['space', 'الفضاء وعلم الفلك', 33],
  ['body', 'جسم الإنسان والحواس', 33],
  ['food', 'الأطعمة والمأكولات', 30],
  ['home', 'المنزل والأثاث والأدوات', 30],
  ['clothing', 'الملابس والأقمشة والإكسسوارات', 30],
  ['professions', 'المهن والحرف والأدوات المهنية', 29],
  ['transport', 'وسائل النقل والمركبات', 30],
  ['musicArts', 'الموسيقى والفنون', 33],
  ['scienceTech', 'العلوم والتكنولوجيا', 29],
  ['sports', 'الرياضة والحركة', 30],
  ['architecture', 'العمارة والمباني والأماكن', 32],
  ['emotions', 'المشاعر والصفات الإنسانية', 32],
  ['timeMeasure', 'الزمن والتقويم والقياسات', 49],
]

test('a topic section opens with its cover, chips and all terms on one page', async ({
  page,
}) => {
  await open(page)
  await page.locator('.world-chapter--geography').click()
  await expect(
    page.locator('.world-chapter.is-current .world-chapter-name'),
  ).toHaveText('الجغرافيا والتضاريس')
  await expect(page.locator('.topic-cover-title')).toHaveText('الجغرافيا والتضاريس')
  await expect(page.locator('.topic-cover-eyebrow')).toContainText('القسم ٠٤')
  await expect(page.locator('.topic-cover-de')).toHaveText('Geografie & Landschaft')
  await expect(page.locator('.topic-cover-facts li')).toHaveCount(3)

  // The whole chapter is open at once: four groups, eight types, 24 rows.
  await expect(page.locator('.topic-group')).toHaveCount(4)
  await expect(page.locator('.topic-type-block')).toHaveCount(8)
  await expect(page.locator('.topic-group h4.topic-type-title')).toHaveCount(8)
  await expect(page.locator('.topic-row')).toHaveCount(24)
  await expect(page.locator('.topic-de').first()).toContainText('Berg')
  await expect(page.locator('.topic-art').first()).toHaveText('der')
  await expect(page.locator('.topic-ar').first()).toHaveText('جبل')
  await expect(page.locator('.topic-say').first()).toHaveText('بِيرْغ')
  await expect(page.locator('.topic-row').first()).toContainText('Berge')

  // Category chips work like the continent and plant chips.
  await expect(page.locator('.world-chips button')).toHaveCount(5)
  await expect(page.locator('.world-chips button.is-active')).toHaveText('الكل')
  await page
    .locator('.world-chips button')
    .filter({ hasText: 'أشكال اليابسة' })
    .click()
  await expect(page.locator('.world-chips button.is-active')).toHaveText(
    'أشكال اليابسة',
  )
  await expect(page.locator('.world-chapters')).toHaveCount(0)
  await expect(page.locator('.section-title')).toHaveText('أشكال اليابسة')
  await expect(page.locator('.eyebrow')).toHaveText('فئة ٠١')
  // Under the category h2 the type headings step down to h3, not h4.
  await expect(page.locator('.topic-type-block h3.topic-type-title')).toHaveCount(2)
  await expect(page.locator('.topic-type-block')).toHaveCount(2)
  await expect(page.locator('.topic-row')).toHaveCount(6)
  await expect(page.locator('.topic-de').first()).toContainText('Berg')

  await page
    .locator('.world-chips button')
    .filter({ hasText: 'المياه' })
    .click()
  await expect(page.locator('.section-title')).toHaveText('المياه')
  await expect(page.locator('.topic-row')).toHaveCount(7)
  await expect(page.locator('.topic-de').first()).toContainText('Fluss')

  await page
    .locator('.world-chips button')
    .filter({ hasText: 'الكل' })
    .click()
  await expect(page.locator('.topic-cover-title')).toHaveText('الجغرافيا والتضاريس')
  await expect(page.locator('.world-chapters')).toBeVisible()
  await expect(page.locator('.topic-row')).toHaveCount(24)

  const toggle = page.locator('.world-key-toggle')
  await expect(toggle).toHaveAttribute('aria-expanded', 'false')
  await toggle.click()
  await expect(page.locator('.world-key-item')).toHaveCount(16)
  await expect(page.locator('.world-key-notes')).toContainText('Agaricus bisporus')
})

test('term rows show plural, scientific term and the inflected article form inline', async ({
  page,
}) => {
  await open(page)
  await page.locator('.world-chapter--minerals').click()

  const quartz = page.locator('.topic-row').filter({
    has: page.locator('.topic-de', { hasText: /^der Quarz$/ }),
  })
  await expect(quartz).toHaveCount(1)
  await expect(quartz.locator('.topic-sci-badge')).toHaveText('مصطلح علمي')
  await expect(quartz.locator('.topic-sci')).toContainText('Siliziumdioxid (SiO₂)')
  await expect(quartz.locator('.topic-kind')).not.toBeEmpty()
  await expect(quartz.locator('.topic-plural')).toContainText('Quarze')

  await page.locator('.world-chapter--space').click()
  const blackHole = page.locator('.topic-row').filter({
    has: page.locator('.topic-de', { hasText: /^das Schwarze Loch$/ }),
  })
  await expect(blackHole).toHaveCount(1)
  await expect(blackHole.locator('.topic-de')).toHaveText('das Schwarze Loch')
  await expect(blackHole.locator('.topic-art')).toHaveText('das')
  await expect(blackHole.locator('.topic-plural')).toContainText('Schwarze Löcher')
})

test('topic search covers the open section and all twenty sections', async ({ page }) => {
  await open(page)
  await page.locator('.world-chapter--geography').click()
  const input = page.locator('input[type="search"]').first()

  await input.fill('جبل')
  await expect(page.locator('.topic-list .topic-de').first()).toContainText('Berg')
  await expect(page.locator('.topic-scope-btn.is-active')).toHaveText('هذا القسم')
  await expect(page.locator('.section-head .eyebrow')).toContainText('بحث في الجغرافيا')
  await expect(page.locator('.world-chips')).toBeVisible()

  await input.fill('مطر')
  await expect(page.locator('.empty h2')).toHaveText('لا مفردة بهذا الاسم')
  await page.locator('.topic-scope-btn').filter({ hasText: 'كل الأقسام' }).click()
  await expect(page.locator('.topic-scope-btn.is-active')).toHaveText('كل الأقسام')
  await expect(page.locator('.section-head .eyebrow')).toContainText('بحث في كل الأقسام')
  await expect(page.locator('.world-search-results .topic-de').first()).toContainText(
    'Regen',
  )

  await input.fill('Hund')
  await expect(
    page.locator('.world-search-results .animal-row').first().locator('.animal-de'),
  ).toContainText('Hund')

  await input.fill('Agaricus bisporus')
  await expect(page.locator('.world-search-results .topic-de').first()).toContainText(
    'Champignon',
  )

  await input.fill('قمر')
  await expect(page.locator('.world-search-results .topic-de').first()).toContainText('Mond')

  await input.fill('Berg')
  const hit = page.locator('.world-search-results .topic-row').first()
  await expect(hit.locator('.topic-de')).toContainText('Berg')
  await expect(hit.locator('.topic-section')).toContainText('الجغرافيا والتضاريس')
  await expect(hit.locator('.topic-plural')).toContainText('Berge')

  await page.locator('.topic-scope-btn').filter({ hasText: 'هذا القسم' }).click()
  await expect(page.locator('.topic-list .topic-de').first()).toContainText('Berg')
  await expect(page.locator('.world-search-results')).toHaveCount(0)

  await page.locator('.search-clear').click()
  await expect(input).toHaveValue('')
  await expect(page.locator('.world-chapters')).toBeVisible()
  await expect(page.locator('.topic-row')).toHaveCount(24)
})

test('topic chips and search reset each other like the original chapters', async ({ page }) => {
  await open(page)
  await page.locator('.world-chapter--geography').click()
  const input = page.locator('input[type="search"]').first()

  await page
    .locator('.world-chips button')
    .filter({ hasText: 'المياه' })
    .click()
  await expect(page.locator('.section-title')).toHaveText('المياه')

  // Typing clears the active chip and searches the whole section.
  await input.fill('جبل')
  await expect(page.locator('.world-chips button.is-active')).toHaveText('الكل')
  await expect(page.locator('.section-title')).toHaveText('نتائج البحث')
  await expect(page.locator('.topic-list .topic-de').first()).toContainText('Berg')

  await page.locator('.search-clear').click()
  await expect(page.locator('.topic-cover-title')).toHaveText('الجغرافيا والتضاريس')
  await expect(page.locator('.world-chips button.is-active')).toHaveText('الكل')
  await expect(page.locator('.topic-row')).toHaveCount(24)

  // A chip click during a search clears the query and narrows to the category.
  await input.fill('جبل')
  await expect(page.locator('.topic-scope')).toHaveCount(1)
  await page
    .locator('.world-chips button')
    .filter({ hasText: 'البيئات الطبيعية' })
    .click()
  await expect(input).toHaveValue('')
  await expect(page.locator('.section-title')).toHaveText('البيئات الطبيعية')
  await expect(page.locator('.world-chips button.is-active')).toHaveText('البيئات الطبيعية')
  await expect(page.locator('.topic-row')).toHaveCount(6)
  await expect(page.locator('.topic-scope')).toHaveCount(0)
})

test('all-section search is reachable from the countries landing and ranks Reis before Zeder for أرز', async ({
  page,
}) => {
  await open(page)
  const input = page.locator('input[type="search"]').first()
  await input.fill('Berg')
  await expect(page.locator('.empty h2')).toHaveText('لا دولة بهذا الاسم')
  await expect(page.locator('.world-chips')).toBeVisible()
  await expect(page.locator('.topic-scope-btn.is-active')).toHaveText('هذا القسم')
  await page.locator('.topic-scope-btn').filter({ hasText: 'كل الأقسام' }).click()
  await expect(page.locator('.section-head .eyebrow')).toContainText('بحث في كل الأقسام')
  await expect(page.locator('.world-search-results .topic-de').first()).toContainText('Berg')

  await input.fill('أرز')
  await expect(page.locator('.world-search-results .topic-de').first()).toContainText('Reis')
  await expect(page.locator('.world-search-results .plant-de').first()).toContainText('Zeder')

  await page.locator('.search-clear').click()
  await expect(page.locator('.world-chapters')).toBeVisible()
  await expect(page.locator('.world-chips')).toBeVisible()
  await expect(page.locator('.topic-scope')).toHaveCount(0)
})

test('every one of the seventeen topic sections opens its cover, categories, types and rows', async ({
  page,
}) => {
  test.setTimeout(90_000)
  await open(page)
  for (const [id, name, count] of TOPIC_SECTIONS) {
    await page.locator(`.world-chapter--${id}`).click()
    await expect(page.locator('.topic-cover-title')).toHaveText(name)
    await expect(
      page.locator('.world-chapter.is-current .world-chapter-name'),
    ).toHaveText(name)
    await expect(page.locator('.topic-group')).toHaveCount(4)
    await expect(page.locator('.topic-type-block')).toHaveCount(8)
    await expect(page.locator('.topic-row')).toHaveCount(count)
    await expect(page.locator('.world-chips button')).toHaveCount(5)
    await expect(page.locator('.world-chips button.is-active')).toHaveText('الكل')
  }
})

test('the time section reaches weekdays and stays inside a 320px screen', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 760 })
  await open(page)
  await page.locator('.world-chapter--timeMeasure').click()
  await expect(page.locator('.topic-cover-title')).toHaveText('الزمن والتقويم والقياسات')

  const pageOverflow = () =>
    page.evaluate(() => {
      const scroll = document.querySelector<HTMLElement>('.home-scroll')
      return Math.max(
        document.documentElement.scrollWidth - document.documentElement.clientWidth,
        scroll ? scroll.scrollWidth - scroll.clientWidth : 0,
      )
    })
  expect(await pageOverflow()).toBeLessThanOrEqual(1)

  // Weekdays sit on the same page as the cover: no click needed to reach them.
  await expect(page.locator('.topic-group')).toHaveCount(4)
  await expect(page.locator('.topic-row')).toHaveCount(49)
  const monday = page.locator('.topic-row').filter({
    has: page.locator('.topic-de', { hasText: /^der Montag$/ }),
  })
  await expect(monday).toHaveCount(1)
  await expect(monday.locator('.topic-plural')).toContainText('Montage')
  expect(await pageOverflow()).toBeLessThanOrEqual(1)

  await page
    .locator('.world-chips button')
    .filter({ hasText: 'التقويم' })
    .click()
  await expect(page.locator('.section-title')).toHaveText('التقويم')
  await expect(page.locator('.eyebrow')).toHaveText('فئة ٠٢')
  await expect(page.locator('.topic-type-block')).toHaveCount(2)
  await expect(page.locator('.topic-row')).toHaveCount(19)
  expect(await pageOverflow()).toBeLessThanOrEqual(1)

  const input = page.locator('input[type="search"]').first()
  await input.fill('الاثنين')
  await expect(page.locator('.topic-row')).toHaveCount(1)
  await expect(page.locator('.topic-de').first()).toContainText('Montag')
  expect(await pageOverflow()).toBeLessThanOrEqual(1)
})
