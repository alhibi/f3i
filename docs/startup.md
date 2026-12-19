# K3 — „Der Glutlaut“ · Identity and entrance

K3 does not show a logo and then replace it with an app. It **enters** through a
signature: a hand-drawn wordmark that is inked in by masks and paths on one
timeline, then turns into the application by opening a circle of live page from
the sun and flying the condensed emblem into its real masthead slot.

The whole entrance is **inline SVG + GSAP 3 + CSS**. There is no WebGL, no
Three.js, no video, no sprite sheet and no generated 3D outline. The GSAP scene
and the full signature geometry are a lazy chunk (`StartupExperience-*.js`): a
returning visit never downloads them. Only the 120×120 compact emblem data stays
in the entry chunk, because every masthead needs `BrandMark`.

---

## 1. Design directions compared

Four directions were drawn and compared before implementation:

| Direction | Idea | Verdict |
|---|---|---|
| **A · Der Dreiklang** (previous identity) | Three tapered voices chasing around a copper diamond on one circle. | Abstract and ownable, but it reads as a mark, not as a character. Its 3D assembly needed WebGL to feel alive, and the flat mark gave the entrance no natural front/back layering. Replaced. |
| **B · Glutläufer über Sonne** (chosen) | A fat-face letterpress K and a flame-hook 3 interlock over an engraved oxblood sun; a horned ink marten, the **Glutläufer**, passes behind the K stem and in front of the 3, with three flame tails. | Strongest contrast (ink + oxblood + flame on warm paper), clear K3 reading at every size, real depth from layer order, and every part has an obvious motion: draw, rise, run, flare, settle. |
| **C · Monogramm-Siegel** | The compact oxblood tile alone, enlarged to full screen. | Excellent as an icon and masthead mark, but static as a 2.5–3.5 s narrative; the full signature carries the story, the tile carries the handoff. Kept as the compact arm. |
| **D · Schriftband** | A long calligraphic ribbon weaving through the letters. | Energetic, but close to the ribbon/tendril spirit of the reference images and fragile below 40 px. Rejected; its organic line quality survives in the flame tails and the beast's body. |

The chosen direction extracts the references' *taste* — bold display type, interlocked
composition, mythic hand-drawn animal, ink-vs-paper contrast, classical editorial
furniture — but none of their subjects or layouts.

### Identity anatomy

- **K** — custom fat-face letterpress letter: bracketed slab serifs, heavy stem,
  two chisel-cut diagonal blades, a carved fork notch and two grain lines. Not typeset.
- **3** — custom flame-hook numeral with two bowls and a carved counter tail; it
  interlocks with the K at the arm and leg tips.
- **Glutläufer** — horned ember marten: ink ribbon body, orange spine stroke,
  saffron markings, two paws gripping the 3, head behind the K stem with a glowing
  eye and breath stroke. Its three flame tails stand for Klang · Kontext · Kultur.
- **Sun** — flat oxblood disc shaded by a deep-oxblood sweep clipped to the disc,
  with ten engraved rings, 36 cream ray ticks and a dotted outer ink ring. It is
  the clock, the reveal hole and the emblem-to-be.
- **Editorial furniture** — top/bottom hairline rules, two saffron diamonds, a
  registration crosshair, a running head (`K3 / DER GLUTLAUT · KLANG · KONTEXT ·
  KULTUR`, `SIGNATUR 03 · MMXXVI`) and the tagline «مرجع الألمانية اليومية».

| Token | Hex | Use |
|---|---|---|
| paper | `#F3EDE2` | curtain, prelude, page ground |
| cream | `#FBF1DD` | the 3, the K inside the compact tile |
| ink | `#15100C` | K, beast, type |
| oxblood | `#91231A` | sun, seal plate, accent type |
| deep oxblood | `#6E1811` | sun shading, engraved depth |
| flame | `#EF5F26` | beast spine, 3 in the tile, sun rim |
| saffron | `#F0AE45` | 3 on the full signature, markings, crest, diamonds |

---

## 2. One geometry source, reusable assets

`scripts/lib/k3-mark.mjs` holds the complete geometry and palette (`K3`, `THREE`,
`SUN`, `HEAD`, `CREATURE`, `FLAMES`, `MARKS`, `COMPACT`, `PALETTE`). Both asset
generators and the runtime read from it, so the screen mark, the masthead mark, the
favicon and the printed SVGs cannot drift apart.

```bash
npm run glyphs   # mark.compact.generated.ts + mark.full.generated.ts + public/brand/*.svg
npm run icons    # public/icons/*.png + favicon
npm run assets   # both
```

| Asset | What it is | Reuse |
|---|---|---|
| `src/features/brand/mark.compact.generated.ts` | `K3_PALETTE` + `K3_COMPACT` as typed data (eager, small) | `BrandMark`, tests |
| `src/features/brand/mark.full.generated.ts` | `K3_FULL` as typed data (lazy entrance chunk only) | `SignatureArt`, `SignatureScene`, tests |
| `public/brand/k3-signature.svg` | full-colour lockup, artboard 1000×640 | posters, README, campaign |
| `public/brand/k3-signature-mono.svg` | one-ink signature; carved gaps use masks `sig-mono-gap` and `sig-mono-bodycut` | single-colour print, embossing, stamps |
| `public/brand/k3-emblem.svg` | compact 120×120 tile (oxblood plate, rx 28, hairline frame) | app mark, social avatar |
| `public/brand/k3-emblem-mono.svg` | one-ink compact tile | small monochrome marks |
| `public/brand/k3-icon.svg` | icon construction (rounded, halo, scale options) | source for raster icons |
| `public/icons/icon-512.png`, `icon-192.png`, `apple-touch-icon.png`, `icon-maskable-512.png`, `favicon-32.png`, `favicon.svg` | PWA / touch / browser icons generated from the compact geometry | installed app, manifest |

The generated modules are split so the entry bundle carries only the compact
emblem: `BrandMark` imports `mark.compact.generated.ts`, while `SignatureArt` and
`SignatureScene` import `mark.full.generated.ts`. The full signature therefore
lives only in the lazy `StartupExperience` chunk (entry JS drops from 286.7 KB /
93.5 KB gzip to 259.4 KB / 82.2 KB gzip; the lazy chunk grows to 133.2 KB /
49.1 KB gzip).

The compact emblem reuses the **same** K stem/blades and 3 path as the full
signature, scaled and recentred; it keeps the glyph block large inside the tile but
clear of the rounded corners. `npm run icons` asserts dimensions and opaque corners.

`src/components/BrandMark.tsx` renders the compact emblem from `K3_COMPACT`
(`mark.compact.generated.ts`) and
accepts CSS custom properties (`--mark-plate`, `--mark-k`, `--mark-three`,
`--mark-crest`, `--mark-frame`) for retinting. It is used in every masthead, the
saved shelf, detail sheets, install sheet, crash screen and the flying seal.

---

## 3. The entrance timeline

Canonical clock: `src/features/startup/StartupTimeline.ts`. Scene = **2560 ms**,
handoff = **700 ms**, nominal total = **3260 ms** (inside the 2.5–3.5 s budget).

| ms | Beat | What happens |
|---:|---|---|
| 0 | `seed` | Paper curtain is already painted. A single ember drops in with a broken ring; the only other motion is the grain. |
| 120 | `sun` | Oxblood sun fades in, grows from scale 0.04 (1.035 overshoot) and unrotates from −24° while its engraved rings straighten. |
| 360 | `three` | The 3 is revealed top-to-bottom through `intro-three-mask`; the scene scales in from 0.975 and settles. |
| 780 | `letter-k` | The K stem rises through `intro-k-stem-clip`; arm and leg blades cut outward through their own clip rects; grain lines and fork notch fade up. |
| 960–1360 | head | The Glutläufer head clips in from the left **behind** the K; the eye pops, overshoots and settles. |
| 1180 | `beast` | The body is inked along its spine: `intro-beast-mask` stroke dash-offset runs 1000 → 0 (1280–1840 ms) on the sampled centerline. |
| 1080–1840 | flames | Three flame tails + two curls grow with stagger; five embers pop and lift. |
| 1760 | `life` | Staggered flame waves (rotation ±1–7°, slight scale), one body surge of ±4.5 px, one quiet eye blink (2080–2240 ms); every wave lands at zero. |
| 1840–2440 | print marks | Rules draw, diamonds pop, the crosshair draws and rotates home, running head and tagline rise in. |
| 2140 | `signature` | The lockup is complete, all secondary motion has stopped; one subtle idle sway stays in the tall flame. |
| 2560 | `settled` | Scene done. Ready → handoff. Not ready → waiting hold. |
| +700 | transition | Sun becomes the seal, the circle opens, home enters below, seal lands in the masthead; overlay unmounts. |

Seekable timeline: all animation is `gsap.timeline({ paused: true })`, driven by
`timeline.time(t)` from a single `requestAnimationFrame` clock in
`SignatureScene.ts`. There is no physics loop and no per-element timer. The root
`data-phase` attribute is written only when the phase changes, not per frame.

### Layer order (back → front)

`SignatureArt.tsx` inlines the SVG once, with `data-fx` hooks:

1. Reveal mask: a white `<mask id="intro-reveal-mask">` whose hole circle expands
   during the handoff, so the signature is erased from the inside out.
2. Print furniture: top/bottom hairline rules, two saffron diamonds, registration
   crosshair.
3. Oxblood sun: dotted outer ink ring, flat oxblood disc, deep-oxblood sweep
   shading clipped to the disc, ten engraved rings, 36 cream ray ticks.
4. Seed ember + diamond core + broken ink ring.
5. Glutläufer head (breath, skull, mouth, fang, saffron eye, cheek strokes, ears,
   inner ear, whiskers; clipped, **behind K**).
6. Flame-hook 3 (under its top-down mask, with an inner engraving clip).
7. Letter K (ink stem, arm and leg; grain lines, fork notch; clip rects for stem/blades).
8. Flame tails, curls and five embers.
9. Glutläufer body and accessories (masked centerline stroke, paws, claws, spine,
   saffron markings, fur lines): **in front of the 3's waist**.
10. Waiting thread (track, two end diamonds, sliding flame spark) and handoff rim circles.

So the beast truly passes behind the K stem (head clipped by the stem's left edge)
and in front of the 3, with negative space, occlusion and drawn engraving giving
depth without any 3D effect.

### Entrance overlay

`StartupExperience.tsx` renders a portal to `<body>`:

- `.intro__curtain` — opaque paper + grain gradient, the layer that gets the
  circular CSS mask during handoff.
- `.intro__stage` — full-viewport SVG (viewBox `-40 -52 1080 744` for safe margins),
  running head, tagline + rule + wait note.
- `.intro-seal` — a 120×120 `BrandMark` that flies on the handoff.
- `.intro-skip` — quiet text control («تخطي المقدمة» + arrow), not a pill.

### Handoff — sun → seal → masthead

`SignatureScene.beginExit()` runs a 700 ms GSAP timeline:

1. Adds `html.intro-revealing`. The home root `.screen--home` is shown immediately
   (its own `.screen` entrance animation is suppressed), while the masthead,
   search, chips, section head, pyramid tiers and install card run their staggered
   reveal animations (280–420 ms, longest ends at 698 ms) under the opening circle.
   Only the elements with a reveal animation run; other `app-frame` animations
   stay paused during the handoff.
2. `.intro__curtain` receives a circular `mask-image` hole (`--reveal-r` from 0 to a
   radius that covers the farthest viewport corner). In parallel, the SVG reveal
   mask's circle and the rim circles expand at the same screen centre. Because the
   hole is cut in the paper layer, what shows inside it is the **live app**, not a
   copy.
3. The seal starts at the sun's exact on-screen rect (measured through the SVG
   `getScreenCTM`), border-radius 50%, then FLIPs over 560 ms (`power3.inOut`) to
   the measured rect of `.screen--home .brand-mark` (36 px on the home masthead), its
   radius becoming the tile's 23.333%. It fades out over the last 85 ms as the real
   mark underneath is already opaque.
4. Skip/top labels/tagline/print marks fade first; the overlay unmounts at 700 ms.
   The longest home reveal animation ends at 698 ms, so everything is already at
   its settled state when the overlay leaves. `html.intro-seen` keeps `.screen--home`
   and its pyramid in that settled state, so neither unmounting nor returning to
   Home from another tab replays a hidden `.screen`/tier entrance.

The reveal circle is a true mask, not a scaled overlay: no layout shift, no white
flash, no crossfade between two screens.

---

## 4. Loading, waiting, skipping, reduced motion

The scene starts immediately; only the transition waits for the app.

1. **First paint** — `index.html` sets the paper `theme-color` and paints the same
   paper + grain via `html.intro-pending:not(.intro-active) body::before`; `#root`
   stays `visibility: hidden`. A 5 s prelude safety net removes the prelude if the
   lazy intro chunk cannot load.
2. **Readiness probe** (`waitForHomeReady`) resolves when `.screen--home .masthead`
   and `.screen--home .pyramid` exist, observed with a `MutationObserver` on
   `#root`. Display fonts (`Thmanyah Sans 400`, `Thmanyah Serif Display 700`,
   `Thmanyah Sans 400` Latin) are requested with `document.fonts.load`; failures
   are tolerated. Two `requestAnimationFrame`s then confirm layout. A 9 s
   `READY_TIMEOUT_MS` safety net plus a 1.4 s React fallback guarantee release.
3. **Waiting hold** — if the 2560 ms scene settles before readiness, the lockup
   rests, the tall flame keeps a faint sway, and the SVG waiting thread appears under
   the art (a hairline track with two end diamonds and a flame spark sliding across,
   1.25 s ease, repeat). The note «نُرتّب الصفحة» appears under the tagline
   (`role="status"`). No spinner. When readiness arrives the handoff starts on the
   next frame; no freeze, no jump.
4. **Skip** — the control fades in after 700 ms (`SKIP_DELAY_MS`) in both the
   animated and the reduced-motion card. Before the scene settles, `requestSkip()`
   accelerates the remaining scene to its settled frame in ~180 ms
   (`SKIP_CATCHUP_MS`) and runs the normal handoff. Once the scene is already
   settled, clicking skip runs the handoff immediately — if the home chunk is still
   loading, the circle opens onto the app shell's own «جارٍ التحميل…» state instead
   of leaving a dead control. It fades out during the handoff, and when the overlay
   unmounts, keyboard focus moves from the skip button to the app's main
   heading/screen. In reduced motion, skip dismisses the static card directly with
   no animation.
5. **Reduced motion** — `prefers-reduced-motion: reduce` instantiates the same SVG
   and calls `seek(SETTLE_MS)` without starting the scene RAF: a fully composed,
   static signature card with no scene motion, no idle flame, no waiting thread and
   no reveal animation. It holds for at least 850 ms and hands over directly as soon
   as the home is ready. If the page is still loading after the hold, the static
   note «نُرتّب الصفحة» (`role="status"`, no transition) appears, and the skip
   control remains available as an immediate escape hatch. Global reduced-motion
   CSS removes the home reveal animations; `html.intro-seen` keeps `.screen--home`
   settled.
6. **Failure** — constructor/DOM errors are caught; a small diagnostic panel is
   logged and (except in debug) the overlay fades out after 220 ms and the app is
   revealed. `ErrorBoundary` also marks the session key seen before showing its
   fallback, preventing a reload loop.

### Session and URL controls

| URL | Effect |
|---|---|
| `/` | plays once per session; key `sessionStorage['f3i:intro:v2']` |
| `/?intro=1` | replays even if seen |
| `/?intro=0` | skips the overlay (used by existing e2e specs) |
| `/?introDebug=1` | inspector: paused, HUD, scrubber, beat list, stats |
| `/?introDebug=1&hud=0` | inspector without HUD (for screenshots) |
| `/?introDebug=1&t=1500` | inspector starting at time `t` ms |

Deep links (`/#/nouns`, …) skip the intro. The inline bootstrap in `index.html`,
`shouldPlay()` in `StartupExperience.tsx`, the service-worker reload handler and
`ErrorBoundary.tsx` all share the same key. The service worker's update reload
removes `intro*` / `hud` params and marks the session seen, so an update never
replays the scene.

### Inspector

`window.__f3iIntro` exists only with `introDebug=1`:

`duration` (2560), `totalDuration` (3260), `seek(ms)`, `scrub(ms)`, `play()`,
`pause()`, `reveal()`, `setReady(bool)`, `stats()`, `snapshot()`.

Inspection points: `0, 120, 260, 360, 560, 780, 980, 1180, 1380, 1600, 1820, 2080,
2320, 2560`. The HUD shows time, phase, frame time/FPS, waiting, transition ms,
viewport, DPR, and all beats; buttons call the same seek path.

---

## 5. Files

```text
scripts/lib/k3-mark.mjs              single geometry + palette source
scripts/make-glyphs.mjs              writes mark.compact/full.generated.ts + public/brand/*.svg
scripts/make-icons.mjs               writes public/icons/* from the compact emblem
src/features/brand/mark.compact.generated.ts eager K3_PALETTE / K3_COMPACT
src/features/brand/mark.full.generated.ts    lazy K3_FULL
src/features/startup/StartupTimeline.ts  beats, phases, inspection points, timeouts
src/features/startup/SignatureArt.tsx    inline SVG scene with data-fx hooks
src/features/startup/SignatureScene.ts   GSAP timeline, clock, idle, waiting, handoff
src/components/StartupExperience.tsx     portal overlay, readiness probe, inspector
src/components/BrandMark.tsx             compact emblem component
src/styles/startup.css                   overlay, mask handoff, home reveal, HUD
src/styles/base.css                      compact mark classes
index.html                               prelude, session gate, update reload
```

Removed with the old scene: `StartupScene`, `choreography`, `direction`, `handoff`,
`domAnchors`, `glyphGeometry`, `glyphOutlines.generated`, `audio`, `materials/`,
`particles/`, `portal/`, `shaders/`, and the `three` / `@types/three` dependencies.

---

## 6. Performance model and measurements

**Design rules**

- One timeline, one `requestAnimationFrame`; GSAP tweens only transform-like
  properties, opacity, and the handful of SVG attrs needed for masks/clips.
- No per-frame React state. React renders once; the scene mutates DOM directly.
- The HUD receives stats only in debug mode. `data-phase` changes only when the
  phase changes.
- `will-change` is limited to `.intro-seal` (transform + opacity while it flies).
  The overlay has no `backdrop-filter`, no blur and no drop-shadow on animated
  layers. The grain is a static multiply layer.
- App animations under `#root` are paused while
  `html.intro-active:not(.intro-revealing)` so hidden pulses/springs do not burn
  frames behind the curtain. During `intro-revealing`, non-reveal `app-frame`
  animations stay paused, `.screen--home` is shown immediately, and only the
  masthead, search, chips, section head, pyramid tiers and install card run their
  one-shot reveal animations.
- The transition touches three SVG attrs + one CSS custom property per frame for
  620 ms, plus the CSS reveal animations under the opening circle; after settle
  only one flame group sways slowly.
- DPR-independent vector scene; no canvas, no pixel buffers to resize.

**Measured** (Playwright headless Chromium 159 in the cloud VM, software
compositing — no physical GPU, no display; rAF cadence 60 Hz; real Thmanyah fonts
installed; console errors/warnings: 0; measured after the live-reveal fix). rAF
deltas were split by the state of the document, so boot time is not mixed into
the two animation phases:

| Run | Phase | Frames / span | Avg | p50 | p95 | Max | Frames >17 ms | Long tasks | JS heap |
|---|---|---|---|---|---:|---:|---:|---:|---|---|
| 390×844 @2x, run 1 | scene | 150 / 2.50 s | 16.67 ms | 16.7 | 16.7 | 16.8 | 0 | none | 19.6 MB |
| | transition | 40 / 0.667 s | 16.67 ms | 16.7 | 16.8 | 16.8 | 0 | | |
| 390×844 @2x, run 2 | scene | 148 / 2.50 s | 16.89 ms | 16.7 | 16.8 | 33.4 | 2 | one 54 ms boot task at ~0.13 s | 18.4 MB |
| | transition | 33 / 0.650 s | 19.69 ms | 16.7 | 33.4 | 49.9 | 5 (1 >33 ms) | | |
| 390×844 @2x, CPU 4× throttle | scene | 119 / 2.95 s | 24.79 ms | 16.7 | 66.6 | 250.0 | 22 (9 >33 ms) | multiple 55–377 ms during load/scene, two 81–100 ms after handoff | 18.4 MB |
| | transition | 17 / 0.567 s | 33.34 ms | 33.2 | 66.7 | 66.7 | 9 (5 >33 ms) | | |
| 1440×900 @1x | scene | 56 / 3.10 s | 55.36 ms | 50.0 | 100.1 | 116.7 | 53 (42 >33 ms) | four 53–107 ms | 16.3 MB |
| | transition | 9 / 0.583 s | 64.82 ms | 66.6 | 100.0 | 100.0 | 8 | | |

- One unthrottled phone run held 16.7 ms in both phases with no frame above 17 ms
  and no long task. The second held 16.9 ms average in the scene (2 frames >17 ms
  out of 148), while its transition averaged 19.7 ms with 5 frames >17 ms (max
  49.9 ms) and one 54 ms boot task before the scene started. Run-to-run variance
  in the shared, software-rendered VM is visible; the transition (full-viewport
  mask + live home CSS reveals) is the more expensive phase.
- Under 4× CPU throttling in software rendering the scene averaged 24.8 ms
  (~40 fps, p95 66.6 ms) and the transition 33.3 ms (~30 fps), with real long
  tasks (55–377 ms) during load/scene. That is the stress case; GPU-backed phones
  should do better, but this is where a low-end device drops frames.
- The 1440×900 headless run was noisy and slower than an earlier run in this VM
  (this run averaged 55.4 ms scene / 64.8 ms transition, roughly 18 / 15 fps; an
  earlier run averaged 34.7 ms / 57.4 ms, roughly 29 / 17 fps) because of software
  rasterisation. It says nothing definitive about a GPU-backed desktop.
- **120 Hz was not physically tested**: the cloud VM has no display and no GPU. The
  8.33 ms budget target is addressed by the structural rules above, not claimed as
  a measured guarantee. Profile on real Android/iOS hardware before making a
  120 fps claim; the transition and the flame wave interval are the first places
  to check.
- QA evidence: debug-driven handoff samples — at ~120 ms `.screen--home` opacity 1
  and masthead 0.64 with `intro-mast-in` running; at ~240 ms masthead 0.82 and
  search 0.56; at ~360 ms masthead 0.97, search 0.91, section head 0.77, first
  tiers 0.84/0.77/0.65; after unmount every home element is at opacity 1 and
  neither `.screen--home` nor the tiers have running animations (no re-fade).
  Normal phone flow: reveal began ~3.09 s after navigation, overlay gone ~4.0 s.
  Slow home chunk (5 s delayed): waiting state appeared with «نُرتّب الصفحة»,
  skip from the waiting hold opened the app shell in ~0.71 s and moved focus to
  `<main>`; reduced-motion slow home: static wait note after the hold, zero running
  animations in the card, skip dismissed it in ~0.04 s. Earlier QA: same-session
  reload at `/` shows no overlay and masthead `opacity: 1` immediately; deep link
  `/#/nouns` skips the scene; internal navigation never remounts it; 320×568 fits
  with no horizontal overflow (issue line collapses to `03` below 360 px); the 14
  inspection frames were reviewed at 320, 390, 820, 1440 and 1920 widths.
  Playwright: `e2e/entrance.spec.ts` covers live reveal, keyboard skip + focus and
  reduced motion; the full e2e suite passes (38 tests, no retries; an earlier
  pre-fix run needed one retry when the cold dev-server transform of the 3.7 MB
  encyclopedia data chunk exceeded its 3 s visibility timeout).

**Not verified here:** physical devices, 90/120 Hz displays, thermal throttling,
real iOS Safari, GPU raster cost, screen readers on a real device. The Playwright
e2e suite covers app behaviour with `?intro=0` plus `e2e/entrance.spec.ts` for the
entrance itself; CI runs it on push/PR.

---

## 7. Checks and commands

```bash
npm run check       # lint, data validators, all tests (incl. entrance contract), build
npm run test:core   # timeline, mark geometry/assets, wiring guards
npm run assets      # regenerate mark.compact/full + public/brand + icons
npm run test:e2e    # full browser suite incl. e2e/entrance.spec.ts (CI)
```

`npm run build` runs `assets` first, so a clean clone regenerates the signature,
emblem, monochrome assets, icons, `mark.compact.generated.ts` and
`mark.full.generated.ts` before TypeScript and Vite.

Local visual review: `/?introDebug=1` (inspector), `/?introDebug=1&hud=0&t=2560`
(final frame), `/?intro=1` (autoplay), or emulate reduced motion in DevTools and
open `/?intro=1`.
