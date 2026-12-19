# K3 — „Der Glutlaut“ · Identity and entrance

K3 does not show a logo and then replace it with an app. It **enters** through a
signature: a dimensional lockup built from gradient materials, feathered ink
masks, calligraphic nib strokes, procedural flame life and a slow dolly-back
camera on one millisecond-seekable timeline. It then turns into the application
by opening a circle of live page from the sun and flying the condensed emblem
into its real masthead slot.

The whole entrance is **inline SVG + Canvas 2D FX + GSAP 3 + CSS**. There is no
WebGL, no Three.js, no video, no sprite sheet and no generated 3D outline. The
GSAP scene, the canvas painter and the full signature geometry are a lazy chunk
(`StartupExperience-*.js`): a returning visit never downloads them. Only the
120×120 compact emblem data stays in the entry chunk, because every masthead
needs the shared `BrandLockup` tile.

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
- **Sun** — oxblood disc rendered as a material: radial deep-oxblood core, a cream
  rim light on the upper-left arc, an inner warm highlight, ten engraved rings,
  36 cream ray ticks and a dotted outer ink ring, with a soft outer bloom. It is
  the clock, the reveal hole and the emblem-to-be.
- **Editorial furniture** — top/bottom hairline rules, two saffron diamonds, a
  registration crosshair, and the tagline «مرجع الألمانية اليومية». The entrance
  running head is typeset as masked lines (`K3 / DER GLUTLAUT`, `KLANG · KONTEXT ·
  KULTUR`, `SIGNATUR 03 · MMXXVI`).

### Material and motion treatment

- **Gradient materials.** Every coloured surface is a graded material, never a
  flat fill: radial sun with shade and rim light, cream 3 with top-to-bottom shade,
  ink K with a subtle warm sheen band, flame gradients (outer, hot core, tall, core
  tip), beast fill with a warm spine highlight, eye glow, breath halo, seed halo.
- **Feathered ink masks.** The 3 and the K (stem, arm, leg) and the head are not
  hard-clipped. Each sits behind a luminance mask whose gradient edge travels ahead
  of the fill, so ink blooms into the letterform with a soft leading edge.
- **Calligraphic nibs.** Three nib strokes write the K just ahead of its ink, and
  one writes the 3; each has a warm halo stroke and fades as the ink arrives.
- **Camera.** A single continuous dolly-back: the scene opens tight on the ember
  seed at 1.48× and −3.2°, pans and rolls while pulling back on a decelerating
  curve, and comes to rest on the full artboard by 2.4 s. Everything remains
  millisecond-seekable because the camera is part of the same GSAP timeline.
- **Procedural life.** Flame groups are deformed with closed-form sine mixes
  (rotation, skew, vertical scale) rather than keyframed loops; SVG embers pop in
  with a back-out curve and hover; a canvas layer adds bloom sprites, drifting
  embers, dust, the running ember on the beast's spine and the handoff light.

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
| `src/features/brand/mark.compact.generated.ts` | `K3_PALETTE` + `K3_COMPACT` as typed data (eager, small) | `BrandMark`, `BrandLockup`, tests |
| `src/features/brand/mark.full.generated.ts` | `K3_FULL` as typed data (lazy entrance chunk only) | `SignatureArt`, `SignatureScene`, tests |
| `public/brand/k3-signature.svg` | full-colour lockup, artboard 1000×640 | posters, README, campaign |
| `public/brand/k3-signature-mono.svg` | one-ink signature; carved gaps use masks `sig-mono-gap` and `sig-mono-bodycut` | single-colour print, embossing, stamps |
| `public/brand/k3-emblem.svg` | compact 120×120 tile (oxblood plate, rx 28, hairline frame) | app mark, social avatar |
| `public/brand/k3-emblem-mono.svg` | one-ink compact tile | small monochrome marks |
| `public/brand/k3-icon.svg` | icon construction (rounded, halo, scale options) | source for raster icons |
| `public/icons/icon-512.png`, `icon-192.png`, `apple-touch-icon.png`, `icon-maskable-512.png`, `favicon-32.png`, `favicon.svg` | PWA / touch / browser icons generated from the compact geometry | installed app, manifest |

The generated modules are split so the entry bundle carries only the compact
emblem: `BrandMark` and `BrandLockup` import `mark.compact.generated.ts`, while
`SignatureArt` and `SignatureScene` import `mark.full.generated.ts`. The full
signature therefore lives only in the lazy `StartupExperience` chunk (entry JS drops
from 286.7 KB / 93.5 KB gzip to 259.4 KB / 82.2 KB gzip; the lazy chunk grows to
158.6 KB / 55.8 KB gzip including the canvas FX layer).

The compact emblem reuses the **same** K stem/blades and 3 path as the full
signature, scaled and recentred; it keeps the glyph block large inside the tile but
clear of the rounded corners. `npm run icons` asserts dimensions and opaque corners.

`src/components/BrandMark.tsx` renders the compact emblem from `K3_COMPACT`
(`mark.compact.generated.ts`) and accepts CSS custom properties (`--mark-plate`,
`--mark-k`, `--mark-three`, `--mark-crest`, `--mark-frame`) for retinting.
`src/components/BrandLockup.tsx` wraps it for use in the interface:

- `BrandLockup` — the seal tile plus the red accent dot, with an accessible name of
  `K3`. Used by all ten lexicon tabs and World, in the Saved shelf (rendered as a
  `<span>` so the page keeps its own `h1`), in detail sheets, the install sheet,
  the crash screen and the flying seal.
- `BrandWords` — the soft, small, light-weight Latin line `Klang · Kontext ·
  Kultur` (LTR) with saffron middots, sitting under the lockup above the search
  field on every tab. There is no typeset `K3` masthead text anywhere in the app.

---

## 3. The entrance timeline

Canonical clock: `src/features/startup/StartupTimeline.ts`. Scene = **2560 ms**,
handoff = **700 ms**, nominal total = **3260 ms** (inside the 2.5–3.5 s budget).
`BEAT_MS`, the 14 inspection points and the session key are unchanged.

| ms | Beat | What happens |
|---:|---|---|
| 0 | `seed` | Paper curtain is already painted. A single ember halo drops in with a broken ring and a pulse of light while the camera sits tight on it. |
| 120 | `sun` | Oxblood sun fades in, grows with a soft overshoot and straightens while its engraved rings and ticks settle; a canvas light wave expands around it. |
| 360 | `three` | A saffron nib writes the 3 (400–860 ms); the ink blooms top-to-bottom through a feathered mask (470–1030 ms); a sheen band sweeps across it (920–1340 ms). |
| 780 | `letter-k` | Three calligraphic nibs write stem, arm and leg (780–1270 ms); feathered masks fill the stem (810–1170 ms), arm (960–1280 ms) and leg (1050–1370 ms); the sheen, fork notch and grain lines finish by 1720 ms. |
| 960–1840 | head | The Glutläufer head emerges from behind the K stem through a horizontal feathered mask, steps forward, and its eye pops with overshoot; whiskers and later a blink follow. |
| 1260 | `beast` | The body is inked along its spine: `intro-beast-mask` runs `stroke-dashoffset` 1000 → 0 (1260–1840 ms) with a glowing runner ember on the canvas; body surge, paw grips and a 2080–2240 ms eye blink follow. |
| 1080–1840 | flames | Three flame tails and two curls grow with stagger and overshoot; five SVG embers pop in and hover. |
| 1840–2560 | print marks + type | Rules draw, diamonds pop, the crosshair draws and rotates home, the masked running-head lines rise (1900–2540 ms), the issue number lands (1980–2500 ms) and the tagline appears; every tween ends by 2560 ms. |
| 2560 | `settled` | Scene done. Ready → handoff. Not ready → waiting hold. |
| +700 | transition | Sun becomes the seal, the circle opens with an ember rim and spark burst, home enters below, seal lands in the masthead; overlay unmounts. |

Seekable timeline: all animation is `gsap.timeline({ paused: true })`, driven by
`timeline.time(t)` from a single `requestAnimationFrame` clock in
`SignatureScene.ts`. Procedural values are closed-form functions of `t` too, so
seeking the same millisecond always paints the same frame. There is no physics
loop and no per-element timer. The root `data-phase` attribute is written only when
the phase changes, not per frame.

### Layer order (back → front)

`SignatureArt.tsx` inlines the SVG once, with `data-fx` hooks:

1. **Materials (`<defs>`)** — radial sun core, shade, cream rim light and inner
   glow; ink wash; cream 3 gradient and its shade; three flame gradients; beast
   fill and spine, spine highlight, eye and breath gradients; nib strokes (saffron
   → flame), sheen bands, ember gradients.
2. **Feathered masks** — luminance masks for the 3, K stem/arm/leg and head, each
   with black edges outside the shape and a soft white gradient plate that moves
   across it; the reveal mask `intro-reveal-mask` covers the camera's whole opening
   envelope (`-380 -150 1400 920`) with a black hole circle that grows on handoff.
3. **Camera rig** — `camera-move` (pan) wrapping `camera` (zoom + roll, pinned to
   the artboard centre), so every path stays in art coordinates.
4. **Print furniture** — top/bottom hairline rules, two saffron diamonds,
   registration crosshair.
5. **Oxblood sun** — outer bloom, shaded disc, rim light and inner highlight,
   engraved rings, ray ticks and the dotted outer ink ring.
6. **Seed ember** — halo, diamond core, broken ink ring and pulse.
7. **Glutläufer head** (breath, skull, mouth, fang, saffron eye, cheek strokes,
   ears, inner ear, whiskers; behind K).
8. **Flame-hook 3** — gradient fills and inner shading behind its feathered mask,
   engraving clip and sheen band, plus its nib and halo.
9. **Letter K** — ink fills and shading, fork notch, grain lines, sheen sweep and
   three nib strokes with halos; the arm and leg overlap the 3, leaving a crisp
   carved gap where they cross.
10. **Flames** — three tails and two curls with hot cores, plus five embers.
11. **Glutläufer body and accessories** — masked centerline body, paws, spine and
    highlight, saffron markings, fur lines, eye and breath: in front of the 3.
12. **Waiting thread** (track, two end diamonds, sliding flame spark).
13. **Ember rim** — outlined rings carrying the opening circle during handoff.

Above the SVG sits the canvas FX layer (`intro__fx`), then the editorial type and
controls. The beast truly passes behind the K stem (head clipped by the stem's left
edge) and in front of the 3.

### Canvas 2D life

`SignatureScene` owns a single DPR-capped (≤ 1.5) canvas the size of the stage.
Every sprite is pre-rendered once through `makeGlow` (saffron, flame, oxblood,
cream, dust); nothing is allocated per frame. Layers drawn in `drawFx(t)`:

- sun, seed, flame-base and beast-runner halos (bloom via the `lighter` composite);
- 12 flame embers rising from six seeded flame origins, looping with closed-form
  trajectories;
- 7 spine embers that wake as the beast mask passes their `getPointAtLength`
  position, plus the glowing runner ember itself;
- 24 dust motes drifting slowly across the artboard;
- ambient sparks that appear once the scene has settled (`has-been-settled`), so
  the waiting hold stays quietly alive without re-running the scene.

All particle specs are generated once with a seeded `mulberry32`, so the same
`t` paints the same pixels. Screen positions are mapped through the camera group's
live `getScreenCTM()`, so bloom and embers follow the dolly-back exactly. Seeking
resets `ambientMs` to zero. During the handoff `drawExitFx()` paints an ember rim
(three soft strokes + an inner hairline) on the opening circle and a 22-spark burst
around the sun.

### Entrance overlay

`StartupExperience.tsx` renders a portal to `<body>`:

- `.intro__curtain` — opaque paper + grain gradient, the layer that gets the
  circular CSS mask during handoff.
- `.intro__stage` — full-viewport `.intro__canvas` (the SVG, viewBox `-40 -52 1080
  744` for safe margins), the `.intro__fx` canvas above it, and the editorial type.
- `.intro__top` — masked running-head lines (`K3 / DER GLUTLAUT`, `KLANG · KONTEXT ·
  KULTUR`, `SIGNATUR 03 MMXXVI`) that rise out of clip masks; the issue number
  lands with a small back-out.
- `.intro-seal` — a 120×120 `BrandMark` that flies on the handoff.
- `.intro-skip` — quiet text control («تخطي المقدمة» + arrow), not a pill.

### Handoff — sun → seal → masthead

`SignatureScene.beginExit()` runs a 700 ms GSAP timeline:

1. Parks the camera on its rest matrix (`camera-move` x/y 0, `camera` scale 1,
   rotation 0) so the sun, the reveal circle and the seal share one centre, then
   adds `html.intro-revealing`. The home root `.screen--home` is shown immediately
   (its own `.screen` entrance is suppressed), while the masthead, search, chips,
   section head, pyramid tiers and install card run their staggered reveal
   animations (280–420 ms, longest ends at 698 ms) under the opening circle. Only
   those reveal targets run; other `app-frame` animations stay paused.
2. `.intro__curtain` receives a circular `mask-image` hole (`--reveal-r` from 0 to a
   radius that covers the farthest viewport corner). In parallel, the SVG reveal
   mask's circle and the rim circles expand at the same screen centre, the canvas
   paints the ember rim and spark burst, and the header type and print marks fade.
   Because the hole is cut in the paper layer, what shows inside it is the **live
   app**, not a copy.
3. The seal starts at the sun's exact on-screen rect (measured through the SVG
   `getScreenCTM`), border-radius 50%, then FLIPs over 560 ms (`power3.inOut`) to
   the measured rect of `.screen--home .saved-brand, .screen--home .brand-lockup
   .brand-mark` (the 36 px seal tile in the home masthead); its radius becomes the
   tile's 23.333%. It fades out over the last 85 ms as the real tile underneath is
   already opaque.
4. The overlay unmounts at 700 ms. The longest home reveal animation ends at
   698 ms, so everything is already settled when the overlay leaves.
   `html.intro-seen` keeps `.screen--home` and its pyramid in that state, so
   neither unmounting nor returning to Home from another tab replays a hidden
   entrance.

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
   rests, the flames keep a calm procedural sway, ambient embers and dust continue
   on the canvas, and the SVG waiting thread appears under the art (a hairline
   track with two end diamonds and a flame spark sliding across, 1.25 s ease,
   repeat). The note «نُرتّب الصفحة» appears under the tagline (`role="status"`). No
   spinner. When readiness arrives the handoff starts on the next frame; no freeze,
   no jump.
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
   and canvas, calls `seek(SETTLE_MS)` without starting the scene RAF, and holds the
   static card with no scene motion, no idle flame, no waiting thread and no reveal
   animation (the canvas rests at its settled frame, slightly dimmed via
   `.intro--reduced`). It holds for at least 850 ms and hands over directly as soon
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
src/features/startup/SignatureArt.tsx    SVG materials, masks, nibs, camera rig, hooks
src/features/startup/SignatureScene.ts   GSAP timeline, camera, flames, canvas FX, handoff
src/components/StartupExperience.tsx     portal overlay, canvas stage, readiness probe, inspector
src/components/BrandMark.tsx             compact emblem component
src/components/BrandLockup.tsx           seal tile lockup + Klang · Kontext · Kultur line
src/styles/startup.css                   overlay, mask handoff, canvas layer, home reveal, HUD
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
  properties, opacity, and the handful of SVG attrs needed for masks and stroke
  draws. Canvas FX and flame life are painted from closed-form functions of `t`.
- No per-frame React state. React renders once; the scene mutates DOM directly.
- The HUD receives stats only in debug mode. `data-phase` changes only when the
  phase changes.
- `will-change` is limited to `.intro-seal` (transform + opacity while it flies).
  The overlay has no `backdrop-filter`, no CSS `filter` and no drop-shadow on
  animated layers; blur and bloom are pre-rendered glow sprites drawn with
  `lighter` on the canvas. The grain is a static multiply layer.
- The canvas backing store is capped at DPR 1.5 and resized only on resize; glow
  sprites are generated once.
- The SVG reveal mask covers only the camera's opening envelope (`1400 × 920`), not
  the full zoom box; the ink masks cover only their letterform; mask gradient plates
  move by transform instead of repainting gradients.
- The camera stays an SVG group transform: a CSS-transform camera on the whole
  canvas layer was tried and reverted because it regressed phone frame times
  (promoting the full-viewport SVG to a composited layer forces a full-layer
  re-rasterise and re-upload every frame in software rendering).
- App animations under `#root` are paused while
  `html.intro-active:not(.intro-revealing)` so hidden pulses/springs do not burn
  frames behind the curtain. During `intro-revealing`, non-reveal `app-frame`
  animations stay paused, `.screen--home` is shown immediately, and only the
  masthead, search, chips, section head, pyramid tiers and install card run their
  one-shot reveal animations.

**Measured** (Playwright headless Chromium in the cloud VM, software compositing —
no physical GPU, no display; rAF cadence 60 Hz; real Thmanyah fonts installed;
console errors/warnings: 0). rAF deltas were split by the state of the document
(scene vs transition), and gaps longer than 200 ms are listed separately as boot
gaps rather than mixed into the averages:

| Run | Phase | Frames / span | Avg | p50 | p95 | Max | Frames >17.5 ms | Frames >33.5 ms |
|---|---|---|---:|---:|---:|---:|---:|---:|
| 390×844 @2x, run 1 | scene | 149 / 3.20 s | 16.89 ms | 16.7 | 16.8 | 33.4 | 2 | 0 |
| | transition | 41 / 0.68 s | 17.08 ms | 16.7 | 16.8 | 33.3 | 1 | 0 |
| 390×844 @2x, run 2 | scene | 149 / 3.20 s | 16.89 ms | 16.7 | 16.8 | 49.9 | 1 | 1 |
| | transition | 40 / 0.68 s | 17.52 ms | 16.7 | 33.2 | 33.3 | 2 | 0 |
| 390×844 @2x, canvas hidden | scene | 150 / 3.22 s | 16.78 ms | 16.7 | 16.7 | 33.4 | 1 | 0 |
| | transition | 42 / 0.70 s | 17.07 ms | 16.7 | 16.8 | 33.2 | 1 | 0 |
| 390×844 @2x, CPU 4× throttle | scene | 93 / 3.30 s | 28.21 ms | 33.3 | 33.5 | 116.7 | 51 | 4 |
| | transition | 27 / 0.70 s | 26.92 ms | 33.3 | 50.0 | 66.5 | 13 | 2 |
| 1440×900 @1x | scene | 54 / 4.73 s | 75.00 ms | 66.7 | 116.6 | 150.0 | 48 | 48 |
| | transition | 12 / 0.68 s | 62.12 ms | 50.0 | 133.3 | 133.3 | 10 | 10 |

- One boot gap (~717–833 ms) appears at the start of every run while the lazy
  chunk and home data load; it is excluded from the frame statistics above. No
  other gap exceeded 200 ms.
- Both unthrottled phone runs held the 60 Hz budget: scene average 16.9 ms, p95
  16.8 ms, at most two frames above 17.5 ms out of 149 and at most one above
  33.5 ms. The transition averaged 17.1–17.5 ms with at most two frames above
  17.5 ms.
- Hiding the canvas FX layer changed the phone average by ~0.1 ms (16.78 vs 16.89
  ms), so the ember/bloom layer fits inside the frame budget in this environment.
- Under 4× CPU throttling the scene averaged 28.2 ms (~35 fps, p95 33.5 ms, four
  frames above 33.5 ms) and the transition 26.9 ms (~37 fps), a clear improvement
  in tail latency over the earlier clip-rect scene in the same stress case. That is
  the stress case; GPU-backed phones should do better, but this is where a low-end
  device drops frames.
- The 1440×900 headless run is slower and noisy because the VM rasterises the SVG
  entirely on the CPU (75 ms scene / 62 ms transition in this run; other runs of the
  same build vary widely). It says nothing definitive about a GPU-backed desktop.
- **120 Hz was not physically tested**: the cloud VM has no display and no GPU. The
  8.33 ms budget target is addressed by the structural rules above, not claimed as
  a measured guarantee. Profile on real Android/iOS hardware before making a
  120 fps claim.
- Visual QA evidence (Playwright, 390×844@2x): the 14 inspection frames were
  reviewed after the material rewrite; the feathered ink edges, dimensional sun,
  nib strokes, running ember on the beast, flame/ember life, masked running-head
  lines and final composed lockup were checked, plus a close-up of the art at
  1380/1600/1820/2560 ms. The 320×568 final frame fits without horizontal overflow,
  and tab headers were checked at 320 and 390. Reduced motion shows the composed
  static card. The handoff was sampled visually mid-flight (ember rim on the opening
  circle, seal tile in flight, live verb list already visible under the hole).
- `e2e/entrance.spec.ts` covers live reveal, keyboard skip + focus, reduced
  motion, the all-tab `BrandLockup` + `Klang · Kontext · Kultur` masthead guard
  and millisecond seek determinism (same time → same pixels and camera matrix).
  The full Playwright suite passed in this round: 52 tests, no retries, including
  a delayed-home waiting-hold handoff (skip from the wait keeps
  `is-transitioning` and a live `mask-image` after React re-renders) and an
  exact-identity assertion for the masked head lines at 2560 ms.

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
