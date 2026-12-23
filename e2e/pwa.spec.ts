import { expect, test } from '@playwright/test'

// Runs against the production build served by `vite preview` with service
// workers enabled. A fresh test context has no worker and no cache, so the
// first test proves the app does not pretend to work without a network.

test('a first visit with no network fails instead of serving a fake offline shell', async ({
  page,
  context,
  baseURL,
}) => {
  await context.setOffline(true)
  await expect(
    page.goto(`${baseURL}/?intro=0&e2e=pwa-cold-offline`, {
      waitUntil: 'domcontentloaded',
    }),
  ).rejects.toThrow()
  await context.setOffline(false)
})

test('the built app exposes an installable manifest and a ready service worker', async ({
  page,
}) => {
  await page.goto('/?intro=0&e2e=pwa-install', { waitUntil: 'domcontentloaded' })
  await expect(page.locator('.screen--today .today-sky')).toBeVisible()
  await expect(page.locator('.offline-status.is-ready')).toBeVisible({
    timeout: 30_000,
  })

  const manifestResponse = await page.request.get('/manifest.webmanifest')
  expect(manifestResponse.ok()).toBe(true)
  const manifest = (await manifestResponse.json()) as {
    name: string
    short_name: string
    display: string
    start_url: string
    icons: { sizes: string; purpose?: string }[]
  }
  expect(manifest.name).toContain('K3')
  expect(manifest.short_name).toBe('K3')
  expect(manifest.display).toBe('standalone')
  expect(manifest.start_url).toBeTruthy()
  const sizes = manifest.icons.map((icon) => icon.sizes)
  expect(sizes).toEqual(expect.arrayContaining(['192x192', '512x512']))
  expect(
    manifest.icons.some((icon) => (icon.purpose ?? '').includes('maskable')),
  ).toBe(true)

  // Reload once so the activated worker controls the page.
  await page.reload({ waitUntil: 'domcontentloaded' })
  await expect(page.locator('.screen--today .today-sky')).toBeVisible()
  const worker = await page.evaluate(async () => {
    const registration = await navigator.serviceWorker.ready
    const names = await caches.keys()
    let cached = 0
    for (const name of names) {
      if (!name.includes('precache')) continue
      const cache = await caches.open(name)
      cached += (await cache.keys()).length
    }
    return {
      active: registration.active?.state ?? null,
      scriptURL: registration.active?.scriptURL ?? null,
      controlled: Boolean(navigator.serviceWorker.controller),
      precacheNames: names.filter((name) => name.includes('precache')),
      cached,
    }
  })
  expect(worker.active).toBe('activated')
  expect(worker.scriptURL).toContain('/sw.js')
  expect(worker.controlled).toBe(true)
  expect(worker.precacheNames.length).toBeGreaterThan(0)
  expect(worker.cached).toBeGreaterThan(50)
})

test('after one online visit the app reopens offline on a deep route, reaches encyclopedia details and keeps history and saves', async ({
  page,
  context,
}) => {
  await page.goto('/?intro=0&e2e=pwa-offline#/verbs', { waitUntil: 'domcontentloaded' })
  await expect(page.locator('.screen--verbs .pyramid')).toBeVisible()
  await expect(page.locator('.offline-status.is-ready')).toBeVisible({
    timeout: 30_000,
  })

  // Record search history while online.
  const input = page.locator('input[type="search"]').first()
  await input.focus()
  await input.fill('Termin')
  await expect(page.locator('.search-history')).toHaveCount(0)
  await page.waitForTimeout(900)
  await page.getByRole('button', { name: 'مسح البحث' }).click()
  await expect(
    page.locator('.search-history-chip').filter({ hasText: 'Termin' }),
  ).toBeVisible()

  // Open a verb and save it.
  await page.locator('.verb-token').first().click()
  await expect(page.locator('.screen--detail')).toBeVisible()
  const saveVerb = page.getByRole('button', { name: 'حفظ الفعل' })
  await saveVerb.click()
  await expect(
    page.getByRole('button', { name: 'إزالة من المحفوظات' }),
  ).toHaveAttribute('aria-pressed', 'true')

  // Go offline and reload on the verb deep link.
  await context.setOffline(true)
  await page.reload({ waitUntil: 'domcontentloaded' })
  await expect(page.locator('.screen--detail')).toBeVisible()
  await expect(
    page.getByRole('button', { name: 'إزالة من المحفوظات' }),
  ).toHaveAttribute('aria-pressed', 'true')

  await page.getByRole('button', { name: 'رجوع' }).click()
  await expect(page.locator('.screen--verbs .pyramid')).toBeVisible()

  // Search history survived the offline reload.
  const offlineInput = page.locator('input[type="search"]').first()
  await offlineInput.focus()
  await expect(
    page.locator('.search-history-chip').filter({ hasText: 'Termin' }),
  ).toBeVisible()

  // Encyclopedia index, search bodies and an entry detail all load offline.
  await page.evaluate(() => {
    location.hash = '#/encyclopedia'
  })
  await expect(page.locator('.enc-map')).toBeVisible()
  const encInput = page.locator('input[type="search"]').first()
  await encInput.fill('Termin')
  const firstEntry = page.locator('.enc-entry-list .enc-entry').first()
  await expect(firstEntry).toBeVisible()
  await expect(page.locator('.enc-entry-de').first()).toHaveText('der Termin')
  await firstEntry.click()
  await expect(page.locator('.screen--enc-detail')).toBeVisible()
  await expect(page.locator('.enc-title')).toHaveText('der Termin')
  await page.getByRole('button', { name: 'رجوع إلى الموسوعة' }).click()
  await expect(page.locator('.enc-results')).toBeVisible()

  // Saved items survived and resolve to their saved row.
  await page.evaluate(() => {
    location.hash = '#/saved'
  })
  await expect(page.locator('.screen--saved')).toBeVisible()
  await expect(page.locator('.saved-row')).toHaveCount(1)
  await expect(page.locator('.saved-row-title').first()).toBeVisible()

  await context.setOffline(false)
})
