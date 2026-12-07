# The f3i title sequence

The home page opens with a 5.4-second real-time title sequence. It is not a video, a GIF, a sprite sheet, or a Lottie file: every frame is rendered by WebGL2 from a single GSAP timeline, and the title opens onto the real React DOM.

This document covers the choreography, the rendering architecture, the debug inspector, the quality behaviour, and what has (and has not) been verified on device.

## Timeline

| Time | Beat | What should read on screen |
|---:|---|---|
| 0–1500ms | Arrival | Warm paper. The ink letters `f`, `3`, and `i` drop in one by one, squash on contact, and settle into one wordmark. |
| 1500–2100ms | Bounce | A short, happy hop in place. The rims warm to copper, the contact shadows tighten; the body stays ink. |
| 2100–3500ms | Hopscotch | The three lanes never cross. `f` hops low on the left, `3` bounces at the centre, `i` leaps highest on the right, each with its own rhythm. |
| 3500–3900ms | Gathering | The letters run in, the paper stage dims to ink, and the bodies become energy in the final 100 ms. |
| 3900–4200ms | Impact | The three streams meet at the portal. A compact white-hot core, sparks, an asymmetrical shock front. |
| 4200–5400ms | Aperture | An organic SDF aperture opens from the centre, crosses `.app-frame`, and grows off the viewport, revealing the real DOM. The canvas then leaves and the GPU resources are disposed. |

The canonical beat boundaries live in `StartupTimeline.ts`; nothing in the scene hard-codes a second timeline.

## Architecture

```text
src/components/StartupExperience.tsx   lifecycle, session gate, skip, fallback, HUD, debug API
src/styles/startup.css                 overlay, skip, reduced-motion mark, failure panel, HUD
src/features/startup/
  StartupTimeline.ts                   GSAP timeline and the single state object
  StartupScene.ts                      renderer, passes, frame loop, quality, seeking, disposal
  choreography.ts                      hop lanes, parabolic arc sampler, convergence path tables
  glyphGeometry.ts                     extrusion, bevels, per-glyph fragments
  glyphOutlines.generated.ts           Fontkit output (do not edit by hand)
  materials/glyphMaterial.ts           shared glyph uniforms, including squash and stage
  shaders/glyph.ts                     ink-on-paper / mineral material, ignition, velocity morph, glow pass
  shaders/environment.ts               paper stage, dot grid, contact shadows, dark backdrop, light spill
  shaders/particles.ts                 atmosphere, sparks, impact core
  shaders/composite.ts                 bloom/trail composite, paper grade / ACES, shock front, aperture
  audio.ts                             gesture-gated synthesised impact
  portal/ImpactCore.ts                 impact core mesh
  particles/Atmosphere.ts              ambient dust
  Fragments.ts                         per-glyph fragment cloud
```

### One state, one frame loop

`StartupTimeline` writes a single `IntroState` through GSAP tweens. `StartupScene` owns exactly one `requestAnimationFrame` loop, computes motion from the **elapsed timeline time** (not frame deltas), updates the view matrices, uploads the uniforms, and renders. Seeking for the debug inspector uses the same path: pause the timeline, set its time, apply the timeline state, and render once. View geometry (`computeFrame()`) is recomputed only on resize, since it depends on the viewport, not on time.

There is no second animation loop, no per-object timer, and no CSS animation driving the 3D. The DOM skip button and reduced-motion mark are CSS only.

### Geometry and material

- Extrusion and bevel are built once in `glyphGeometry.ts` from the generated outlines. Each glyph is centred on its own bounds and carries `uGlyphCenter`/`uGlyphSize`; the shader composes the shared word-space axis from `position.x + uGlyphCenter.x`.
- The beauty material is a custom `ShaderMaterial` with a `uStage` crossfade: matte ink on warm paper for the first 3.5 s, then the original dark mineral body, ember veins, hot perimeter, and white-hot core. On paper, the body is pulled toward the app ink; the copper survives in the bevel and rim.
- `uSquash` is a cartoon scale around the glyph's own centre: contact compresses it vertically and widens it, flight stretches it. It is applied before the view transform, so it changes weight without changing the letter's identity.
- The velocity morph is done in **view space** and only during the final 100 ms: `along` is the direction of the sampled convergence velocity, `across` is perpendicular. Glyphs stretch along their real motion, compress across it, and taper behind; they bank, yaw, and pitch but never tumble. During the gathering, the stretch stays at its resting value so solid stems never shear.

### Selective bloom and trails

Two render layers are used: `GLOW_LAYER` for the emissive clone of the glyphs and particles, and the beauty scene for the rest. The glow scene is rendered into its own target, blurred by `UnrealBloomPass`, and added back in the composite. The effect is selective: only energy blooms, not the whole frame.

Trails are accumulated in a ping-pong `HalfFloat` target by drawing the emissive scene with a decaying history and a small camera-relative smear. The composite adds the history at `uTrailStrength`.

### Paper stage and contact shadows

The environment shader has two complete worlds and a `uStage` crossfade. The paper world is the app's ivory with a 24-dot grid, fibre grain, a warm top light, a copper bloom behind the wordmark, and one soft contact shadow per glyph at a fixed floor. The shadows are projected from the real glyph positions and lose opacity as a letter rises, so the hop reads against the paper instead of floating. The composite grades paper with a direct sRGB transfer and only applies ACES once the stage has turned dark, which keeps the first 3.5 s at the app's actual ivory rather than a filmic grey.

### Sound

`audio.ts` synthesises a short wooden thump, a filtered paper crackle, and two quiet copper partials at 3900 ms. Browsers block audio without a gesture, so the context is armed at scene creation and resumed on the first `pointerdown` or `keydown`. A small ink-and-copper speaker pill (“اضغط للصوت”) fades in at 1.25 s above the skip control and disappears once audio is unlocked or the dark stage begins; the whole screen is the tap target, so the pill never traps the gesture. If there is no interaction the impact is silent and the visual is unaffected. The sound has no external asset and no persistent toggle.

### Aperture and DOM reveal

The aperture is an SDF in `composite.ts`: a radial field with time-varying harmonics and a fine rim. It is **transparent inside**, so the real page shows through the canvas. The origin is the centre of `.app-frame`; the radius is expressed in viewport-height units and is allowed to exceed the frame and the viewport. The DOM is never cloned, snapshotted, or scrolled: `#root` is inert and scroll-locked while the intro is active, and the overlay is removed from `document.body` after the aperture completes.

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

- Timeline position, play/pause, scrub, and 14 quick-seek points: 0, 500, 1000, 1490, 1600, 2200, 2800, 3400, 3700, 4000, 4200, 4700, 5200, 5400ms.
- Quality information: tier, DPR, frame time, draw calls, triangles.
- `&hud=0` hides the panel for clean captures; the debug API stays available.
- `window.__f3iIntro` exposes `seek(ms)`, `play()`, `pause()`, `stats()`, `snapshot()`, `bloom(scale)`, `trail(scale)`, and `debugMode(mode)`.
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

The sequence was inspected at 430×932 and 320×568 in Chromium through the cloud preview, using `?introDebug=1&hud=0&v=N` and `window.__f3iIntro.seek(ms)`. Contact sheets were assembled from 100 ms samples across the hop phase. Captures are development artefacts and are not shipped.

What was checked:

- 0/300/600/900ms: the first painted frame is warm paper, not a black canvas; the letters pop in one by one, the `i` dot stays a separate diamond, and the wordmark is crisp after the soft-focus pass was removed. The canvas is hidden until its first render, so a slow module load shows paper rather than black.
- 1500/1650/1850/2100ms: the ignition bounce squashes on contact and stretches in the air; the body stays dark ink with a copper rim and a warm paper halo rather than turning into a bright slab.
- 2100–3400ms (100 ms contact sheet): the three lanes stay separate, `f`/`3`/`i` keep their reading order, the shadows stay on the floor while the letters rise, and no glyph leaves the 320×568 viewport.
- 3500/3600/3700/3800ms: the letters gather upright — the earlier diagonal shear on the `i` was traced to the convergence stretch and fixed; the paper dims to ink in roughly 120 ms, and only the last 100 ms becomes energy.
- 3900/4000ms: the collision still produces the compact core, sparks, and directional warm shock front. The stage-1 shader path and the impact timeline were not rewritten; the frame was checked visually, not pixel-diffed against the previous build.
- 4700/5200ms: the aperture rim is continuous, the real app header and search field show through, and the final frame is the ivory home screen with no reload.
- A full non-debug run completes, sets `f3i:intro:v1`, removes the overlay and leaves the app interactive. In the cloud browser this took about nine seconds because the software GPU runs at ~8 fps and the frame delta is capped; it is not a duration change.

What was **not** checked:

- Real Android Chrome or iOS Safari, 90/120 Hz behaviour, thermal throttling, and hardware WebGL2 drivers. The cloud browser is desktop Chromium at a phone viewport.
- Audibility of the impact sound on a real device. The Web Audio path runs without throwing during a completed playback, but the cloud environment has no usable audio output and the context only starts after a gesture.
- WebGL context loss on hardware. The defensive path exists but was not forced on a physical device.
- A pixel-level diff of the collision against the previous release; the shader and timeline for that stage are unchanged, and the visual was reviewed, but it was not compared frame-by-frame.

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
