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
  // Let the first paints happen before driving the handoff; WebKit/Firefox
  // under software rendering may still be finishing the initial style pass.
  await page.evaluate(
    () =>
      new Promise<void>((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
      }),
  )

  // Drive the handoff and sample the mid-transition state on animation frames
  // in the same task, so slow first paints (software WebKit/Firefox) cannot
  // insert a gap between reveal and reading the pre-animation state.
  const mid = await page.evaluate(
    () =>
      new Promise<{
        stillRevealing: boolean
        screen: number
        masthead: number
        sky: number
        card: number
        skyAnimations: { name: string; state: string }[]
      }>((resolve) => {
        const intro = (window as unknown as { __f3iIntro?: IntroApi })
          .__f3iIntro
        intro?.seek(2560)
        intro?.reveal()
        const read = () => {
          const opacity = (selector: string) =>
            Number(
              getComputedStyle(document.querySelector(selector) as Element)
                .opacity,
            )
          const sky = document.querySelector(
            '.screen--today .today-sky',
          ) as HTMLElement | null
          return {
            stillRevealing: document.documentElement.classList.contains(
              'intro-revealing',
            ),
            screen: opacity('.screen--today'),
            masthead: opacity('.screen--today .masthead'),
            sky: opacity('.screen--today .today-sky'),
            card: opacity('.screen--today .today-card-slot'),
            skyAnimations: sky
              ? sky.getAnimations().map((animation) => ({
                  name: (animation as CSSAnimation).animationName,
                  state: animation.playState,
                }))
              : [],
          }
        }
        const started = performance.now()
        const tick = () => {
          const snapshot = read()
          const revealed =
            snapshot.stillRevealing &&
            snapshot.masthead > 0.4 &&
            snapshot.sky > 0.05 &&
            snapshot.card > 0.02 &&
            snapshot.skyAnimations.some(
              (animation) =>
                animation.name === 'intro-rise-in' &&
                animation.state === 'running',
            )
          if (revealed || performance.now() - started > 620) resolve(snapshot)
          else requestAnimationFrame(tick)
        }
        tick()
      }),
  )
  expect(mid.stillRevealing).toBe(true)
  expect(mid.screen).toBeGreaterThan(0.95)
  expect(mid.masthead).toBeGreaterThan(0.4)
  expect(mid.sky).toBeGreaterThan(0.05)
  expect(mid.card).toBeGreaterThan(0.02)
  expect(mid.skyAnimations).toContainEqual({ name: 'intro-rise-in', state: 'running' })

  await expect(page.locator('.intro')).toHaveCount(0, { timeout: 2500 })
  await expect(page.locator('html')).toHaveClass(/intro-seen/)
  const after = await page.evaluate(() => {
    const today = document.querySelector('.screen--today') as HTMLElement
    return {
      screenAnims: today.getAnimations().length,
      skyAnims: (document.querySelector('.screen--today .today-sky') as HTMLElement).getAnimations().length,
      masthead: Number(getComputedStyle(document.querySelector('.screen--today .masthead') as Element).opacity),
      session: sessionStorage.getItem('f3i:intro:v2'),
    }
  })
  expect(after.screenAnims).toBe(0)
  expect(after.skyAnims).toBe(0)
  expect(after.masthead).toBe(1)
  expect(after.session).toBe('1')
})

test('the home masthead shows the seal tile and brand dot, without a typed K3', async ({
  page,
}) => {
  await page.goto('/?intro=0&e2e=home-masthead-tile', { waitUntil: 'domcontentloaded' })
  const brandLine = page.locator('.screen--today .brand-line')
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
    '/verbs',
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
    await expect(words).toHaveText('Klang · Kontext · Kultur')
    expect(await words.getAttribute('dir')).toBe('ltr')
    // Assistive tech must hear three separate words, not one mashed token:
    // strip the decorative middots exactly as an accessible-name computation does.
    const spoken = await words.evaluate((element) => {
      const clone = element.cloneNode(true) as HTMLElement
      clone.querySelectorAll('[aria-hidden="true"]').forEach((node) => node.remove())
      return (clone.textContent ?? '').trim().replace(/\s+/g, ' ')
    })
    expect(spoken, hash).toBe('Klang Kontext Kultur')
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

  // Today opens at the root, wears the same lockup and three K-words, and is
  // the one tab that carries no search field.
  await page.goto('/?intro=0&e2e=masthead-today#/', { waitUntil: 'domcontentloaded' })
  const today = page.locator('main.screen--today').first()
  const todayBrand = today.locator('.brand-line')
  await expect(todayBrand.locator('.brand-mark')).toBeVisible()
  await expect(todayBrand.locator('.brand-dot')).toHaveText('.')
  await expect(today.getByRole('heading', { level: 1, name: 'K3' })).toBeVisible()
  const todayText = await todayBrand.evaluate((element) =>
    (element as HTMLElement).innerText.replace(/\s+/g, ''),
  )
  expect(todayText).toBe('.')
  const todayWords = today.locator('.masthead .brand .brand-words')
  await expect(todayWords).toHaveText('Klang · Kontext · Kultur')
  await expect(todayWords).toHaveAttribute('dir', 'ltr')
  await expect(today.locator('input[type="search"]')).toHaveCount(0)
  await expect(today.locator('.search-field')).toHaveCount(0)
  await expect(today.locator('.today-sky')).toBeVisible()
  await expect(today.locator('.today-card-slot')).toBeVisible()

  // The five-language studio wears the same lockup and three K-words above its
  // hero, and like Today it carries no search field.
  await page.goto('/?intro=0&e2e=masthead-polyglot#/polyglot', {
    waitUntil: 'domcontentloaded',
  })
  const poly = page.locator('main.screen--polyglot').first()
  await expect(poly.locator('.brand-line .brand-mark')).toBeVisible()
  await expect(poly.locator('.brand-line .brand-dot')).toHaveText('.')
  await expect(poly.getByRole('heading', { level: 1, name: 'K3' })).toBeVisible()
  const polyText = await poly
    .locator('.brand-line')
    .evaluate((element) => (element as HTMLElement).innerText.replace(/\s+/g, ''))
  expect(polyText).toBe('.')
  const polyWords = poly.locator('.masthead .brand .brand-words')
  await expect(polyWords).toHaveText('Klang · Kontext · Kultur')
  await expect(polyWords).toHaveAttribute('dir', 'ltr')
  await expect(poly.locator('input[type="search"]')).toHaveCount(0)
  await expect(poly.locator('.poly-hero')).toBeVisible()
  await expect(poly.locator('.poly-card')).toHaveCount(248)
  await expect(poly.locator('.poly-lang')).toHaveCount(1240)
  await expect(poly.locator('.poly-card .poly-thread')).toHaveCount(1240)
  await expect(poly.locator('.poly-lang__say')).toHaveCount(1240)
  await expect(poly.locator('.poly-lang__say').first()).toBeVisible()
  await expect(poly.locator('.poly-say-toggle')).toHaveCount(0)
  await expect(poly.locator('.poly-hub__tip')).toHaveCount(0)
  await expect(poly.locator('.poly-hub__kind')).toHaveCount(0)
  await expect(poly.locator('.poly-hero__go')).toHaveCount(3)
  await expect(poly.locator('.poly-studio__tab')).toHaveCount(4)
  await expect(poly.locator('.poly-daily')).toBeVisible()
  await poly.locator('.poly-studio__tab--quiz').click()
  await expect(poly.locator('.poly-quiz__start')).toBeVisible()
  await poly.locator('.poly-quiz__start').click()
  await expect(poly.locator('.poly-quiz__option')).toHaveCount(4)
  await poly.locator('.poly-studio__tab--match').click()
  await expect(poly.locator('.poly-match__start')).toBeVisible()
  await poly.locator('.poly-match__start').click()
  await expect(poly.locator('.poly-match__card--prompt')).toHaveCount(4)
  await expect(poly.locator('.poly-match__card--choice')).toHaveCount(4)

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

  // The timeline itself must finish at 2560 ms: the masked running-head lines
  // and the issue number are at exact identity when the scene settles.
  const settled = await page.evaluate(() => {
    const intro = (window as unknown as { __f3iIntro: IntroApi }).__f3iIntro
    intro.seek(2560)
    const els = Array.from(
      document.querySelectorAll('.intro [data-fx="type-item"], .intro [data-fx="type-no"]'),
    )
    const isIdentity = (el: Element) => {
      const t = getComputedStyle(el).transform
      if (t === 'none') return true
      const m = new DOMMatrixReadOnly(t)
      return (
        Math.abs(m.a - 1) < 1e-6 &&
        Math.abs(m.b) < 1e-6 &&
        Math.abs(m.c) < 1e-6 &&
        Math.abs(m.d - 1) < 1e-6 &&
        Math.abs(m.e) < 1e-6 &&
        Math.abs(m.f) < 1e-6
      )
    }
    return { count: els.length, identity: els.every(isIdentity) }
  })
  expect(settled.count).toBeGreaterThanOrEqual(6)
  expect(settled.identity).toBe(true)
})

test('the waiting hold hands over under the opening circle', async ({ page }) => {
  // Delay the lazy Today route past the 2560 ms scene so the waiting hold
  // appears, then skip from it and check the reveal mask stays live after
  // React re-renders the overlay (the bug that dropped is-transitioning).
  await page.route('**/src/routes/TodayRoute*', async (route) => {
    // Wide enough for slow software-rendered browsers to reach the 2560 ms
    // scene end before the route resolves.
    await new Promise((resolve) => setTimeout(resolve, 7000))
    await route.continue()
  })
  await page.goto('/?intro=1&e2e=intro-waiting', { waitUntil: 'domcontentloaded' })
  await expect(page.locator('.intro.is-waiting')).toBeVisible({ timeout: 9500 })
  await expect(page.locator('.intro__wait-note')).toBeVisible()
  const skip = page.locator('.intro-skip')
  await expect(skip).toHaveClass(/is-ready/)
  await skip.click()
  await expect(page.locator('.intro')).toHaveClass(/is-transitioning/, { timeout: 1500 })
  await expect(page.locator('html')).toHaveClass(/intro-revealing/)
  // Sample on animation frames: the circular mask starts at 0 and grows on the
  // first GSAP tick, which may arrive after a fixed delay on slow browsers.
  const mid = await page.evaluate(
    () =>
      new Promise<{ classes: string; mask: string; reveal: string }>(
        (resolve) => {
          const started = performance.now()
          const tick = () => {
            const curtain = document.querySelector(
              '.intro__curtain',
            ) as HTMLElement | null
            const css = curtain ? getComputedStyle(curtain) : null
            const snapshot = {
              classes:
                (document.querySelector('.intro') as HTMLElement | null)
                  ?.className ?? '',
              mask: css ? css.maskImage || css.webkitMaskImage || 'none' : 'none',
              reveal: curtain?.style.getPropertyValue('--reveal-r') ?? '',
            }
            const radius = parseFloat(snapshot.reveal)
            if (
              (Number.isFinite(radius) && radius > 0) ||
              performance.now() - started > 600 ||
              !curtain
            ) {
              resolve(snapshot)
              return
            }
            requestAnimationFrame(tick)
          }
          tick()
        },
      ),
  )
  expect(mid.classes).toContain('is-transitioning')
  expect(mid.mask).toContain('radial-gradient')
  expect(parseFloat(mid.reveal)).toBeGreaterThan(0)
  await expect(page.locator('.intro')).toHaveCount(0, { timeout: 3000 })
  await expect(page.locator('.screen--today')).toBeVisible({ timeout: 5000 })
  await expect(page.locator('html')).toHaveClass(/intro-seen/)
})

test('skip is a quiet keyboard control that hands focus to the app', async ({ page }) => {
  await page.goto('/?intro=1&e2e=intro-skip', { waitUntil: 'domcontentloaded' })
  const skip = page.locator('.intro-skip')
  await expect(skip).toHaveClass(/is-ready/, { timeout: 4000 })
  await skip.focus()
  await page.keyboard.press('Enter')
  // The app must be ready before the exit can finish; allow slow first loads
  // on software-rendered WebKit/Firefox.
  await expect(page.locator('.intro')).toHaveCount(0, { timeout: 9000 })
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
    surface: Number(getComputedStyle(document.querySelector('.screen--today') as Element).opacity),
    homeAnims: (document.querySelector('.screen--today') as HTMLElement).getAnimations().length,
  }))
  expect(after.surface).toBe(1)
  expect(after.homeAnims).toBe(0)
  await context.close()
})
