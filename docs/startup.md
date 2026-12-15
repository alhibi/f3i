# The f3i title sequence

The home page opens with a 4.8-second real-time title sequence. It is not a video, a GIF, a sprite sheet, or a Lottie file: every frame is rendered by WebGL2 from a single GSAP timeline, and the title opens onto the real React DOM.

This document covers the choreography, the rendering architecture, the debug inspector, the quality behaviour, and what has (and has not) been verified on device.

## Timeline

The wordmark is kept small and jewel-like: `emWorld` fits the wordmark inside 25% of the viewport width and 18% of its height (whichever constraint is tighter). All movement after arrival is expressed in a shared stage unit `S = min(halfWidth * 0.92, halfHeight * 0.95)` in world units, so the composition keeps the same shape on a 320px phone and a 1440px desktop.

| Time | Beat | What should read on screen |
|---:|---|---|
| 0–900ms | Emergence | Warm paper. `f` starts at 0ms, `3` at +90ms and `i` at +190ms; each arrival lasts 520ms. Each letter falls as a whole, crisp ink piece, lands once at 56% of its arrival with a short squash contact, rebounds a little and settles. The copper cut dot of `i` lags a beat behind its stem. From 500ms to 830ms the copper baseline rule draws outward with a small diamond at each tip; the DOM tagline «مرجع الألمانية اليومية» enters at 620ms. |
| 900–1500ms | Leaps | Two overlapping hops per letter over 600ms, staggered 0/40/80ms (`f`, `3`, `i`). Every hop has its own horizontal offset, depth offset and apex in stage units, and every hop lands back on the paper line: `f` throws left (−0.26S, lift 0.26S) then returns home; `3` hops nearly in place (lift 0.34S) then returns home; `i` throws right (+0.24S, lift 0.41S) then returns home. Take-off and landing gaussians give a brief squash impulse and the landing squash carries into the take-off. Each landing writes a paper ripple at its landing offset. All three letters finish at their exact home with zero velocity on the 1500ms beat. The tagline starts fading at 1160ms (320ms CSS fade) so the paper is clean for take-off. |
| 1500–3360ms | Bird play | The letters take off into one shared closed 3D loop of two full circuits in 1860ms (per-letter progress offsets 0/0.018/0.036 inside the sampler). A three-petal Lissajous curve with a lifted centre makes the letters weave over, under and around each other; a tempo curve `E(u)` gives darting speed bursts and soft glides. On the prototype sweep the loop stays within x ∈ [−0.74, 0.70]S, y ∈ [−0.02, 0.56]S, z ∈ [−0.24, 0.39]S, with a minimum horizontal pair distance of 0.324S (at u ≈ 0.48) and a 3D minimum of 0.514S. In the air each letter banks from its real turn rate (roll), pitches with vertical speed and yaws with horizontal speed; the `i` dot floats against the climb, a light velocity stretch follows the direction of travel, and floor shadows fade as a letter rises. The flight ends at zero speed, upright and hovering, exactly on the merge beat. |
| 3360–3600ms | Merge | A short inhale, then three quadratic swoops (`power2.in`, 220ms, starting +20ms) accelerate to the frame centre along a lateral bow; each letter shrinks 14% and leans into its path. The paper crossfades to the dark stage over 105ms starting at +55ms. Over the last ~80ms (starting at +160ms) the ink body and copper dot turn into a warm ember stream; morph and dim finish together at 3600ms, so no body survives into the collision. |
| 3600–3860ms | Collision | A compact white-gold diamond core with a short glint, sparks and a directional shock front. Flash, bloom and ambient peaks are restrained so the stage clears within ~150ms. |
| 3860–4800ms | Aperture | The organic SDF aperture starts at 3920ms and opens over 780ms with a near-linear in-out curve. Its maximum radius is derived from the viewport corner distance, so it reaches the corners only at the end of the beat rather than halfway through. The rim peaks early and fades by 4780ms; the last frame is fully transparent and the overlay is removed. |

The canonical beat boundaries live in `StartupTimeline.ts`; nothing in the scene hard-codes a second timeline.

## Architecture

```text
src/components/StartupExperience.tsx   lifecycle, session gate, skip, fallback, HUD, debug API
src/styles/startup.css                 overlay, skip, reduced-motion mark, failure panel, HUD
src/features/startup/
  StartupTimeline.ts                   GSAP timeline and the single state object
  StartupScene.ts                      renderer, passes, frame loop, quality, seeking, disposal
  choreography.ts                      arrival, leap, bird-flight and convergence samplers; leap tracks; path tables
  glyphGeometry.ts                     extrusion, bevels, per-glyph fragments and the i-dot accent box
  glyphOutlines.generated.ts           Fontkit output (do not edit by hand)
  materials/glyphMaterial.ts           shared glyph uniforms, including squash, stage, accent and dot lift
  shaders/glyph.ts                     ink-on-paper / mineral material, ignition, velocity morph into light, glow pass
  shaders/environment.ts               paper stage, dot grid, contact shadows, ripples, baseline rule, dark backdrop
  shaders/particles.ts                 atmosphere, sparks, compact diamond impact core
  shaders/composite.ts                 bloom/trail composite, paper grade / ACES, shock front, aperture
  audio.ts                             gesture-gated synthesised impact
  portal/ImpactCore.ts                 impact core mesh
  particles/Atmosphere.ts              ambient dust
  particles/Fragments.ts               per-glyph fragment cloud
```

### One state, one frame loop

`StartupTimeline` writes a single `IntroState` through GSAP tweens. `StartupScene` owns exactly one `requestAnimationFrame` loop, computes motion from the **elapsed timeline time** (not frame deltas), updates the view matrices, uploads the uniforms, and renders. Seeking for the debug inspector uses the same path: pause the timeline, set its time, apply the timeline state, and render once. View geometry (`computeFrame()`) is recomputed only on resize, since it depends on the viewport, not on time.

Analytic motion (arrival, leaps, bird play, convergence path) lives in `choreography.ts` and is sampled from the same timeline time. Nothing is integrated frame to frame, so the motion is identical at any frame rate and the debug seek is exact.

There is no second animation loop, no per-object timer, and no CSS animation driving the 3D. The DOM skip button and reduced-motion mark are CSS only.

### Geometry and material

- Extrusion and bevel are built once in `glyphGeometry.ts` from the generated outlines. Each glyph is centred on its own bounds and carries `uGlyphCenter`/`uGlyphSize`; the shader composes the shared word-space axis from `position.x + uGlyphCenter.x`.
- The beauty material is a custom `ShaderMaterial` with a `uStage` crossfade: matte ink on warm paper for the first 3.36 s, then the dark mineral body, ember veins, hot perimeter, and white-hot core. On paper, the body is pulled toward the app ink; the copper survives in the bevel, rim, and the detached cut dot of the `i`.
- `i`'s dot is not painted on: `glyphGeometry.ts` measures it as an accent box relative to the glyph pivot, and the vertex shader lifts only the vertices above the stem gap (`uDotLift`). The fragment shader masks the dot for copper tinting and emission, so the dot can lag the arrival, float after the stem on each leap, counter the climb in flight, and glow on its own.
- `uSquash` is a brief spring scale around the glyph's own centre, clamped to 0.72–1.28: contact compresses it vertically and widens it, hops stretch it slightly in the air, and the flight adds a small landing carry. It is applied before the view transform, so it changes weight without changing the letter's identity.
- The reveal glint (0.06–0.92 of `uReveal`) is a narrow warm sweep that grazes the bevels and the raked top-left of the face. It never multiplies the body colour, so a letter never passes through grey on its way in.
- The velocity morph is done in **view space** and only during the final ~80 ms of the merge: `along` is the direction of the sampled convergence velocity, `across` is perpendicular. Glyphs stretch along their real motion, compress across it, and taper behind; they bank, yaw, and pitch but never tumble. For the whole bird play each letter stretches modestly along its sampled velocity (0.012 at rest up to 0.077 on a fast dart); leaps and the merge keep the letters solid so stems never shear, and when the morph starts the body fades into the emissive stream instead of tearing into dark shards.

### Selective bloom and trails

Two render layers are used: `GLOW_LAYER` for the emissive clone of the glyphs and particles, and the beauty scene for the rest. The glow scene is rendered into its own target, blurred by `UnrealBloomPass`, and added back in the composite. The effect is selective: only energy blooms, not the whole frame.

Trails are accumulated in a ping-pong `HalfFloat` target by drawing the emissive scene with a decaying history and a small camera-relative smear. The composite adds the history at `uTrailStrength`. In bird play the trail is kept low (0.16) so the paper stays clean and the loops read as flight paths rather than smears.

### Paper stage and contact shadows

The environment shader has two complete worlds and a `uStage` crossfade. The paper world is the app's ivory with a 24-dot grid, fibre grain, a warm top light, a soft copper bloom behind the wordmark, one elliptical contact shadow per glyph at a fixed floor, and one hairline pressure ripple per landing (the arrival and each leap, placed at the landing offset). Shadows and ripples are projected from the real glyph positions and the newest contact event. Shadow height is measured relative to the resting line in stage units, and shadow opacity drops as a letter rises, so a hop or a swoop reads against the sheet instead of floating. The copper baseline rule is drawn in the same shader, outward from the centre, with a small diamond riding each end; it leaves with the paper stage. The composite grades paper with a direct sRGB transfer and only applies ACES once the stage has turned dark, which keeps the first 3.36 s at the app's actual ivory rather than a filmic grey.

The DOM tagline sits outside the canvas and follows the same title class as the rule: it fades in under the settled wordmark at 620ms (320ms opacity, 420ms rise) and fades out from 1160ms, 340ms before take-off, so it is gone before the letters leave the paper. Its vertical position matches the paper rule at every aspect ratio: `calc(50% + min(8.582vw, 9vh) + 1.6vh + 9px)`, where the `min()` is the half-height of the small wordmark. The reduced-motion mark uses the same small proportions.

Before the lazy intro chunk loads, `index.html` paints the same warm paper, dot grid and halo as `.intro-host` while the app is hidden behind it. Once the intro is active that prelude is removed, so the only opaque surface during the sequence is the canvas, and the transparent aperture reveals the real `#root` instead of a paper layer.

### Sound

`audio.ts` synthesises a short wooden thump, a filtered paper crackle, and two quiet copper partials at 3600 ms (`BEAT_MS.impact`). Browsers block audio without a gesture, so the context is armed at scene creation and resumed on the first `pointerdown` or `keydown`. A small ink-and-copper speaker pill (“اضغط للصوت”) fades in at 1.25 s above the skip control and disappears once audio is unlocked or the dark stage begins; the whole screen is the tap target, so the pill never traps the gesture. If there is no interaction the impact is silent and the visual is unaffected. The sound has no external asset and no persistent toggle.

### Aperture and DOM reveal

The aperture is an SDF in `composite.ts`: a radial field with low-frequency harmonics, a fine white-gold rim, a vermilion inner fringe, and a quiet ember veil outside. It is **transparent inside**, so the real page shows through the canvas. The origin is the centre of `.app-frame`; the radius is expressed in viewport-height units and is normalised to the viewport corner distance (`hypot(aspect, 1) * 0.5 * 1.02 + 0.04`), so the opening fills the viewport only at the end of its beat on any aspect ratio. The portal tween runs 60ms after the aperture beat for 780ms with `power1.inOut` (3920–4700ms); the rim is strongest as the opening starts and fades out before the canvas unmounts. The DOM is never cloned, snapshotted, or scrolled: `#root` is inert and scroll-locked while the intro is active, and the overlay is removed from `document.body` after the aperture completes.

## Session, routing, and fallbacks

- `sessionStorage['f3i:intro:v1'] = '1'` marks a completed intro for the session.
- The intro plays only on the home route (`#/`), and only once per session.
- `?intro=1` replays it; `?intro=0` skips it.
- Deep links always skip it.
- Path links such as `/verb/sein` are served as the app document and normalized by the inline bootstrap to their hash form `/#/verb/sein` before React starts, with or without a controlling service worker. Trailing slashes are trimmed and an explicit hash wins, so deep links skip the intro and open the right screen. Missing hashed assets return 404 rather than the app document.
- `prefers-reduced-motion: reduce` shows a static DOM wordmark for a short beat, then reveals the app. No WebGL is created.
- If WebGL2 is unavailable, the module fails to initialise, or the first shader fails to compile, the overlay is removed and a small diagnostic panel is shown in debug mode only. The app remains usable.

## Debug inspector

`?introDebug=1` enables the inspector (dev builds and the deployed site both honour it; it is inert without the query parameter). Debug mode opens paused on the first frame; pressing play runs through and finishes normally, like a user run. Seeking or scrubbing holds a frame for inspection. `introDebug` takes precedence over `intro=0`, matching the inline bootstrap.

- Timeline position, play/pause, scrub, and 14 quick-seek points: 0, 600, 900, 1150, 1480, 1800, 2400, 3000, 3340, 3440, 3560, 3600, 4300, 4800ms.
- Beat labels: Emergence (0), Leaps (900), Bird play (1500), Merge (3360), Collision (3600), Aperture (3860), Application (4800).
- Quality information: tier, DPR, frame time, draw calls, triangles.
- `&hud=0` hides the panel for clean captures; the debug API stays available.
- `window.__f3iIntro` exposes `seek(ms)`, `scrub(ms)`, `play()`, `pause()`, `stats()`, `snapshot()`, `bloom(scale)`, `trail(scale)`, and `debugMode(mode)`.
- `debugMode(1)` returns the composite before the impact/aperture cosmetic passes, which is how the beauty-only frame was checked during development.

The inspector is gated behind the `debug` flag in `StartupExperience`; the extra scene methods are no-ops in a normal session.

## Performance and resilience

- One renderer, one composer, one `requestAnimationFrame`.
- Adaptive DPR: the renderer starts at `min(devicePixelRatio, 2)` and steps down on sustained slow frames; the quality tier lowers the DPR and trail resolution first, then disables optional particles.
- The canvas is `powerPreference: 'high-performance'`, `antialias: false` (the composite is already soft), and `alpha: true` so the aperture can reveal the DOM.
- `webglcontextlost` is prevented from destroying the page; the sequence stops and falls over to the application (or to the debug failure panel when the inspector is open). `webglcontextrestored` is treated as terminal rather than attempting a partial GPU re-upload, so the app is never left behind a dark stage.
- `visibilitychange` pauses the timeline and `pageshow` resumes it. A persisted `pagehide` stops the loop and resumes on `pageshow`; a non-persisted `pagehide` disposes the scene. `resize` and `orientationchange` update the render size and the aperture origin.
- `dispose()` cancels the frame, kills tweens, removes listeners, closes the audio context, disposes geometries, materials, textures, render targets and the renderer, and releases the WebGL context; the React effect removes the debug API.
- After a deploy, a new service worker updates an open tab once. If the intro is running, the reload waits for it to finish (a 12 s fallback covers a paused or hidden tab), marks the intro as seen, and drops `intro`/`introDebug`/`hud` from the URL, so an update never restarts or replays the cinematic.
- React StrictMode is supported: the live scene is adopted across the double mount rather than created twice.

## Visual QA

The small-letter revision was inspected in Chromium through the cloud preview on the production build of this round, using `?intro=1&introDebug=1&hud=0&v=N` with deterministic `window.__f3iIntro.seek(ms)` and clean pages (service worker unregistered, caches cleared) at:

- 390×844: 650, 1200, 1700, 2400, 3000, 3340, 3440, 3500, 3560, 3600, 3800, 4300ms (plus 1050 and 1480 on the 500×659 panel viewport).
- 320×568: 650, 2400, 3500ms.
- 1440×900: 650, 1200, 2400ms.

Captures are development artefacts and are not shipped.

What was checked this round:

- **Small wordmark and title card:** at 390×844 `emWorld` is 0.397 (width-limited at 25% of the viewport width, stage 0.832); at 320×568 it is 0.484 (25% width); at 1440×900 it is height-limited at 18% of the viewport height. The copper rule and the tagline sit below the wordmark with a clear gap at all three sizes, the tagline stays inside the 320px screen, and `scrollWidth - innerWidth` is 0 at 390px. The settled 650ms frame shows the wordmark, rule and tagline together.
- **Leaps (900–1500ms):** frames at 1050, 1200 and 1480ms show the letters leaving the paper at different heights and offsets while the rule fades, with floor shadows and landing ripples; by 1480ms all three are home and upright. The sampler is tested at 2ms steps: hops are ordered and never overlap, first leaps land at the authored offset on the paper line, the last hop returns exactly home at 1500ms, apex > 0.15S, and the largest 2ms step is below 0.06S (no positional jump).
- **Bird play (1500–3360ms):** frames at 1700, 2400, 3000 and 3340ms show the letters crossing in depth with visible banking on `3` and `f`, the `i` dot floating against the climb, and floor shadows that stay small and light. The 3340ms frame shows the hover triangle the merge starts from. Sampler tests assert zero speed at take-off and at the end, `flightEnd()` matching the last sample, the orbit box, a wide 3D loop, pair separation ≥ 0.26S horizontally and ≥ 0.36S in 3D after the opening pass, energy in range, and a peak/mean speed ratio > 2.2 with a sanity cap of 26S/s.
- **Merge and impact (3360–3860ms):** 3440ms is still on paper with the stage just starting to cross and the first bow beginning; 3500ms is on the dark stage with the warm copper bodies converging; 3560ms shows the bodies dissolving into embers; 3600ms the core, flash and sparks; 3800ms the sparks collapsing. The timeline tests assert the stage, converge, morph and dim values at 3.45s, 3.595s, 3.6s and 3.64s, including that all three dims are zero at impact.
- **Aperture (3860–4800ms):** the 4300ms frame at 390×844 shows the real app through a growing organic opening with a continuous rim. The timeline test asserts portal 0.3–0.95 and rim > 0 with core < 0.2 at 4.35s, and portal 1, rim 0, core 0, flash 0 at 4800ms.
- **Lifecycle (re-run on this build):** a full non-debug run completed (`intro-seen` set, overlay removed, `#root` unlocked, `f3i:intro:v1 = '1'`, canvas count 0 after disposal). The skip button measured 114×40 with tabIndex 0 and aria-hidden false and removed the overlay and unlocked the app. A second home visit in the same tab skipped the intro. A deep link (`#/verbs`) set `data-intro="skip"`, skipped without setting the session key, and left the app unlocked. `prefers-reduced-motion: reduce` rendered the static DOM mark and tagline with zero canvases and no skip button, then revealed the app. The normal preview run logged two 403 responses for `manifest.webmanifest` from the signed private preview host; the manifest is part of `dist` and is not loaded by the intro.
- **Tests and docs:** `npm run typecheck`, `npm run test:core` and `npm run check` pass. `scripts/test-core.ts` asserts the beats (900/1500/3360/3600/3860/4800), the 14 inspection points, the timeline state at 0.85/1.2/1.49/1.7/3.34/3.45/3.595/3.6/3.64/4.35/4.8s, the arrival landing and settle, the leap tracks, the flight endpoints/speed/separation/orbit/speed bursts, convergence endpoints, the `i` accent box, and that GLSL argument lists contain no trailing comma. A trailing comma in the accent `mix()` compiled on the dev server but failed in the production build with `ERROR: 0:242: ')' : syntax error`; it is fixed and guarded by that test.

What was **not** checked:

- Real Android Chrome or iOS Safari, 90/120Hz behaviour, thermal throttling, and hardware WebGL2 drivers. The cloud browser is desktop Chromium. The beat timing and motion continuity were verified through deterministic `seek()` frames and the 2ms-step sampler tests in `scripts/test-core.ts`; a full non-debug run also completed, but the rendered motion was not judged frame-by-frame at 60fps on a device.
- Audibility of the impact sound on a real device. The Web Audio path is unchanged this round and was not re-auditioned; the cloud environment has no usable audio output and the context only starts after a gesture.
- WebGL context loss on hardware. The defensive path exists but was not forced on a physical device.
- Desktop 1440×900 was sampled only at 650, 1200 and 2400ms this round; the desktop gather, impact and aperture frames were not recaptured because each desktop frame is slow in this VM. 430×932 was checked in an earlier round and was not recaptured this round.
- A frame-by-frame pixel comparison against the previous release. The visual was reviewed from sampled frames, not diffed.
- The production site `https://de.freebuff.site` at the time of writing this document; the build was verified on the local preview first and published after the checks.

Those items should be verified on the target devices before treating the sequence as device-certified.

## Asset generation

```bash
npm run glyphs   # Fontkit -> src/features/startup/glyphOutlines.generated.ts
npm run icons    # full-bleed PWA icons, maskable, Apple, favicon, SVG
npm run assets   # both
```

`npm run build` runs `assets` first, so a clean clone produces the generated outlines and icons before TypeScript and Vite run. The font is the self-hosted Thmanyah Sans Medium (`public/fonts/thmanyah-sans-Medium.woff2`), used under the Thmanyah Font License; the generated file records the source and licence.

## Files you should not hand-edit

- `src/features/startup/glyphOutlines.generated.ts` — regenerate with `npm run glyphs`.
- `public/icons/*`, `public/favicon*` — regenerate with `npm run icons`.
