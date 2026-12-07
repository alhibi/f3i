# The f3i title sequence

The home page opens with a 5.4-second real-time title sequence. It is not a video, a GIF, a sprite sheet, or a Lottie file: every frame is rendered by WebGL2 from a single GSAP timeline, and the title opens onto the real React DOM.

This document covers the choreography, the rendering architecture, the debug inspector, the quality behaviour, and what has (and has not) been verified on device.

## Timeline

| Time | Beat | What should read on screen |
|---:|---|---|
| 0–1500ms | Emergence | The extruded `f`, `3`, and `i` arrive out of the dark, converge, and settle into one wordmark. The port lights. |
| 1500–2100ms | Ignition | Heat spreads from inside the mineral body: ember veins, a hot perimeter, a compact white core. |
| 2100–3500ms | Flight | The glyphs separate, bank, yaw, and pitch along a flight path, then approach the centre. |
| 3500–3900ms | Transformation | Each character stretches along its real velocity, tapers behind, and becomes a narrow luminous form. |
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
  choreography.ts                      flight tracks, path tables, arc-length sampling
  glyphGeometry.ts                     extrusion, bevels, per-glyph fragments
  glyphOutlines.generated.ts           Fontkit output (do not edit by hand)
  materials/glyphMaterial.ts           shared glyph uniforms
  shaders/glyph.ts                     mineral material, ignition, velocity morph, glow pass
  shaders/environment.ts               backdrop, light spill, trail accumulation
  shaders/particles.ts                 atmosphere, sparks, impact core
  shaders/composite.ts                 bloom/trail composite, ACES grade, shock front, aperture
  portal/ImpactCore.ts                 impact core mesh
  particles/Atmosphere.ts              ambient dust
  Fragments.ts                         per-glyph fragment cloud
```

### One state, one frame loop

`StartupTimeline` writes a single `IntroState` through GSAP tweens. `StartupScene` owns exactly one `requestAnimationFrame` loop, computes motion from the **elapsed timeline time** (not frame deltas), updates the view matrices, uploads the uniforms, and renders. Seeking for the debug inspector uses the same path: pause the timeline, set its time, apply the timeline state, and render once. View geometry (`computeFrame()`) is recomputed only on resize, since it depends on the viewport, not on time.

There is no second animation loop, no per-object timer, and no CSS animation driving the 3D. The DOM skip button and reduced-motion mark are CSS only.

### Geometry and material

- Extrusion and bevel are built once in `glyphGeometry.ts` from the generated outlines. Each glyph is centred on its own bounds and carries `uGlyphCenter`/`uGlyphSize`; the shader composes the shared word-space axis from `position.x + uGlyphCenter.x`.
- The beauty material is a custom `ShaderMaterial` with a dark mineral body, a fine hot perimeter, moving heat veins, and a white-hot core. The face colour is deliberately kept in the ember family; only intensity animates, so the surface never becomes a camouflage pattern.
- The velocity morph is done in **view space**: `along` is the direction of the sampled flight velocity, `across` is perpendicular. Glyphs stretch along their real motion, compress across it, and taper behind; they bank, yaw, and pitch but never tumble.

### Selective bloom and trails

Two render layers are used: `GLOW_LAYER` for the emissive clone of the glyphs and particles, and the beauty scene for the rest. The glow scene is rendered into its own target, blurred by `UnrealBloomPass`, and added back in the composite. The effect is selective: only energy blooms, not the whole frame.

Trails are accumulated in a ping-pong `HalfFloat` target by drawing the emissive scene with a decaying history and a small camera-relative smear. The composite adds the history at `uTrailStrength`.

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
- `dispose()` cancels the frame, kills tweens, removes listeners, disposes geometries, materials, textures, render targets and the renderer, and releases the WebGL context; the React effect removes the debug API.
- After a deploy, a new service worker updates an open tab once. If the intro is running, the reload waits for it to finish (a 12 s fallback covers a paused or hidden tab), marks the intro as seen, and drops `intro`/`introDebug`/`hud` from the URL, so an update never restarts or replays the cinematic.
- React StrictMode is supported: the live scene is adopted across the double mount rather than created twice.

## Visual QA

The sequence was inspected at 430×932 in Chromium through the cloud preview, at every inspection point, using `?introDebug=1&hud=0&v=N` and `window.__f3iIntro.seek(ms)`. The emergence frame was also checked at 320×568, where a 16% exposure lift (applied only on screens ≤360 px wide, during the first 2100 ms) keeps the inner `3` legible; the 430×932 framing remains the reference for composition. Captures are development artefacts in `artifacts/intro/` (ignored by Git) and are not shipped.

What was checked:

- 0–1490ms: the wordmark composes correctly, the `i` dot is a separate diamond, the wordmark is legible at 1490ms.
- 1600ms: ignition reads as heat inside the body, not as a screen flash.
- 2200/2800/3400ms: the glyphs are on screen, banked, and framed inside the viewport.
- 3700ms: the three forms stretch toward the centre, no NaN and no off-screen drift.
- 3900/4000ms: the collision is a compact core with sparks and a thin, directional warm shock front; the earlier full-screen flash was removed and the front was masked so it no longer reads as a full-screen border.
- 4200–5400ms: the aperture's rim is contiguous, the interior is transparent, the real app header and search field are visible through it, and the final frame is the ivory home screen with no flash or reload.
- The canvas is removed after the sequence and the app remains interactive; a reload with the session key or a deep link skips the intro and paints the app with no hidden root.

What was **not** checked:

- Real Android Chrome on a physical phone, including 90/120Hz behaviour, thermal throttling, and Safari/iOS WebGL2. The cloud browser is desktop Chromium at a phone viewport; it cannot reproduce GPU/driver-specific mobile behaviour.
- A real slow-device tier drop, because the cloud preview's frame timing is not representative.
- A WebGL context loss on a physical device. The code path exists and is exercised defensively, but it was not forced on hardware.

Those three items should be verified on the target devices before treating the sequence as device-certified.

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
