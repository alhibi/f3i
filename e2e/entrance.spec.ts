import { expect, test } from '@playwright/test'

type IntroApi = {
  seek: (ms: number) => void
  reveal: () => void
}

// The app's debug global is declared with its full API in StartupExperience;
// the spec reads only the two controls it drives.

test('the live home is already visible and animating under the opening circle', async ({
  page,
}) => {
  await page.goto('/?intro=1&introDebug=1&hud=0&e2e=intro-reveal', {
    waitUntil: 'domcontentloaded',
  })
  await expect(page.locator('.intro')).toBeVisible()
  await page.waitForFunction(
    () =>
      Boolean(
        (window as unknown as { __f3iIntro?: IntroApi }).__f3iIntro,
      ),
  )

  await page.evaluate(() => {
    const intro = (window as unknown as { __f3iIntro?: IntroApi }).__f3iIntro
    intro?.seek(2560)
    intro?.reveal()
  })
  await expect(page.locator('html')).toHaveClass(/intro-revealing/)

  // Mid-handoff (the exit runs for 700 ms): the page under the opening circle
  // must be the real home, not an empty paper frame held at opacity 0.
  await page.waitForTimeout(330)
  const mid = await page.evaluate(() => {
    const opacity = (selector: string) =>
      Number(getComputedStyle(document.querySelector(selector) as Element).opacity)
    const tier = document.querySelector('.screen--home .pyramid .tier') as HTMLElement
    return {
      stillRevealing: document.documentElement.classList.contains('intro-revealing'),
      screen: opacity('.screen--home'),
      masthead: opacity('.screen--home .masthead'),
      search: opacity('.screen--home .search-field'),
      tier: opacity('.screen--home .pyramid .tier'),
      tierAnimations: tier.getAnimations().map((animation) => ({
        name: (animation as CSSAnimation).animationName,
        state: animation.playState,
      })),
    }
  })
  expect(mid.stillRevealing).toBe(true)
  expect(mid.screen).toBeGreaterThan(0.95)
  expect(mid.masthead).toBeGreaterThan(0.4)
  expect(mid.search).toBeGreaterThan(0.1)
  expect(mid.tier).toBeGreaterThan(0.05)
  expect(mid.tierAnimations).toContainEqual({ name: 'intro-tier-in', state: 'running' })

  await expect(page.locator('.intro')).toHaveCount(0, { timeout: 2500 })
  await expect(page.locator('html')).toHaveClass(/intro-seen/)
  const after = await page.evaluate(() => {
    const home = document.querySelector('.screen--home') as HTMLElement
    return {
      screenAnims: home.getAnimations().length,
      tierAnims: (document.querySelector('.screen--home .pyramid .tier') as HTMLElement).getAnimations().length,
      masthead: Number(getComputedStyle(document.querySelector('.screen--home .masthead') as Element).opacity),
      session: sessionStorage.getItem('f3i:intro:v2'),
    }
  })
  expect(after.screenAnims).toBe(0)
  expect(after.tierAnims).toBe(0)
  expect(after.masthead).toBe(1)
  expect(after.session).toBe('1')
})

test('the home masthead shows the seal tile and brand dot, without a typed K3', async ({
  page,
}) => {
  await page.goto('/?intro=0&e2e=home-masthead-tile', { waitUntil: 'domcontentloaded' })
  const brandLine = page.locator('.screen--home .brand-line')
  const mark = brandLine.locator('.brand-mark')
  await expect(mark).toBeVisible()
  await expect(brandLine.locator('.brand-dot')).toHaveText('.')
  await expect(page.getByRole('heading', { level: 1, name: 'K3' })).toBeVisible()
  expect(await mark.getAttribute('aria-label')).toBe('K3')
  // The dot is the only visible text left in the lockup: the tile carries K3.
  const visibleText = await brandLine.evaluate((element) =>
    (element as HTMLElement).innerText.replace(/\s+/g, ''),
  )
  expect(visibleText).toBe('.')
})

test('every tab wears the seal-tile lockup and Klang · Kontext · Kultur above search', async ({
  page,
}) => {
  const tabs = [
    '/',
    '/adjectives',
    '/nouns',
    '/pronouns',
    '/articles',
    '/prepositions',
    '/adverbs',
    '/conjunctions',
    '/encyclopedia',
    '/world',
  ]
  for (const hash of tabs) {
    const slug = hash.replace(/\W+/g, '') || 'home'
    await page.goto(`/?intro=0&e2e=masthead-${slug}#${hash}`, { waitUntil: 'domcontentloaded' })
    const main = page.locator('main.screen').first()
    const brandLine = main.locator('.brand-line')
    await expect(brandLine.locator('.brand-mark')).toBeVisible()
    await expect(brandLine.locator('.brand-dot')).toHaveText('.')
    await expect(main.getByRole('heading', { level: 1, name: 'K3' })).toBeVisible()
    // Only the dot is visible text beside the tile: no typeset black K3 remains.
    const visibleText = await brandLine.evaluate((element) =>
      (element as HTMLElement).innerText.replace(/\s+/g, ''),
    )
    expect(visibleText, hash).toBe('.')
    const words = main.locator('.masthead .brand .brand-words')
    await expect(words).toHaveText('Klang·Kontext·Kultur')
    expect(await words.getAttribute('dir')).toBe('ltr')
    // The brand line lives in the masthead directly above the controls/search.
    const order = await main.evaluate((element) => {
      const brand = element.querySelector('.masthead .brand-words')
      const search = element.querySelector('.controls .search-field')
      if (!brand || !search) return false
      const before = brand.compareDocumentPosition(search) & Node.DOCUMENT_POSITION_FOLLOWING
      return Boolean(before)
    })
    expect(order, hash).toBe(true)
  }

  await page.goto('/?intro=0&e2e=masthead-saved#/saved', { waitUntil: 'domcontentloaded' })
  const savedBrand = page.locator('.saved-brand')
  await expect(savedBrand.locator('.brand-mark')).toBeVisible()
  await expect(savedBrand.locator('.brand-dot')).toHaveText('.')
  const savedText = await savedBrand.evaluate((element) =>
    (element as HTMLElement).innerText.replace(/\s+/g, ''),
  )
  expect(savedText).toBe('.')
})

test('the scene is millisecond-seekable: the same time paints the same frame', async ({
  page,
}) => {
  await page.goto('/?intro=1&introDebug=1&hud=0&t=0&e2e=intro-determinism', {
    waitUntil: 'domcontentloaded',
  })
  await page.waitForFunction(() =>
    Boolean((window as unknown as { __f3iIntro?: IntroApi }).__f3iIntro),
  )
  const frames = await page.evaluate(() => {
    const intro = (window as unknown as {
      __f3iIntro: IntroApi & { seek: (ms: number) => void }
    }).__f3iIntro
    const canvas = document.querySelector('.intro__fx') as HTMLCanvasElement
    const camera = document.querySelector('.intro [data-fx="camera"]') as SVGGElement
    const snapshot = (ms: number) => {
      intro.seek(ms)
      return {
        canvas: canvas.toDataURL(),
        camera: camera.getAttribute('transform'),
        phase: document.querySelector('.intro')?.getAttribute('data-phase'),
      }
    }
    const first = snapshot(1380)
    snapshot(260)
    snapshot(1900)
    const second = snapshot(1380)
    return {
      sameCanvas: first.canvas === second.canvas,
      sameCamera: first.camera === second.camera,
      phase: second.phase,
      width: canvas.width,
      height: canvas.height,
    }
  })
  expect(frames.width).toBeGreaterThan(300)
  expect(frames.height).toBeGreaterThan(600)
  expect(frames.sameCanvas).toBe(true)
  expect(frames.sameCamera).toBe(true)
  expect(frames.phase).toBe('glutlaeufer')
})

test('skip is a quiet keyboard control that hands focus to the app', async ({ page }) => {
  await page.goto('/?intro=1&e2e=intro-skip', { waitUntil: 'domcontentloaded' })
  const skip = page.locator('.intro-skip')
  await expect(skip).toHaveClass(/is-ready/, { timeout: 4000 })
  await skip.focus()
  await page.keyboard.press('Enter')
  await expect(page.locator('.intro')).toHaveCount(0, { timeout: 3500 })
  await expect(page.locator('html')).toHaveClass(/intro-seen/)
  const focus = await page.evaluate(() => ({
    insideMain: Boolean(document.activeElement?.closest('main')),
    session: sessionStorage.getItem('f3i:intro:v2'),
  }))
  expect(focus.insideMain).toBe(true)
  expect(focus.session).toBe('1')
})

test('reduced motion shows the calm card, keeps skip, and hands over without motion', async ({
  browser,
}) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' })
  const page = await context.newPage()
  await page.goto('/?intro=1&e2e=intro-reduced', { waitUntil: 'domcontentloaded' })
  const intro = page.locator('.intro--reduced')
  await expect(intro).toBeVisible({ timeout: 4000 })
  const state = await page.evaluate(() => ({
    skip: Boolean(document.querySelector('.intro--reduced .intro-skip')),
    animations: document.querySelector('.intro--reduced')?.getAnimations().length ?? 0,
  }))
  expect(state.skip).toBe(true)
  expect(state.animations).toBe(0)
  await expect(page.locator('.intro')).toHaveCount(0, { timeout: 3500 })
  await expect(page.locator('html')).toHaveClass(/intro-seen/)
  const after = await page.evaluate(() => ({
    surface: Number(getComputedStyle(document.querySelector('.screen--home') as Element).opacity),
    homeAnims: (document.querySelector('.screen--home') as HTMLElement).getAnimations().length,
  }))
  expect(after.surface).toBe(1)
  expect(after.homeAnims).toBe(0)
  await context.close()
})
