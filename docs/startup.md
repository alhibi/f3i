# The f3i title sequence

The home page opens with a 4.8-second real-time title sequence. It is not a video, a GIF, a sprite sheet, or a Lottie file: every frame is rendered by WebGL2 from a single GSAP timeline, and the title opens onto the real React DOM.

This document covers the choreography, the rendering architecture, the debug inspector, the quality behaviour, and what has (and has not) been verified on device.

## Timeline

| Time | Beat | What should read on screen |
|---:|---|---|
| 0–1150ms | Arrival | Warm paper. `f` starts at 0ms, `3` at +110ms and `i` at +230ms. Each letter falls as a whole, crisp ink piece, lands once with a short squash contact, rebounds a little and settles. The copper cut dot of `i` lags a beat behind its stem. From 580ms the copper baseline rule draws outward with a small diamond at each tip; the DOM tagline «مرجع الألمانية اليومية» enters at 720ms. |
| 1150–1800ms | Ignition | A short coordinated hop in place (530ms, 35ms stagger): anticipation crouch, small arc, contact. The body stays ink; only the copper dot and rim warm. |
| 1800–3150ms | Hopscotch | Two hops per letter in non-crossing lanes, all landing together at 3150ms. `f` lands slightly left and up and returns; `3` rises taller at the centre; `i` hops highest on the right. Each landing writes one brief paper ripple, and the final waypoint of every track is exactly the glyph's home. |
| 3150–3520ms | Transformation | The tagline and rule leave, a short inhale pulls the letters inward (13% scale reduction, easing to 0.13), the paper crossfades to the dark stage in 140ms, and in the final ~90ms the ink body recedes while the geometry turns into a warm ember stream. All three bodies are gone at 3520ms. |
| 3520–3820ms | Collision | A compact white-gold diamond core with a short glint, sparks and a directional shock front. Flash, bloom and ambient peaks are restrained so the stage clears within ~150ms. |
| 3820–4800ms | Aperture | The organic SDF aperture starts at 3880ms and opens over 780ms with a near-linear in-out curve. Its maximum radius is derived from the viewport corner distance, so it reaches the corners only at the end of the beat rather than halfway through. The rim peaks early and fades by 4780ms; the last frame is fully transparent and the overlay is removed. |

The canonical beat boundaries live in `StartupTimeline.ts`; nothing in the scene hard-codes a second timeline.

## Architecture

```text
src/components/StartupExperience.tsx   lifecycle, session gate, skip, fallback, HUD, debug API
src/styles/startup.css                 overlay, skip, reduced-motion mark, failure panel, HUD
src/features/startup/
  StartupTimeline.ts                   GSAP timeline and the single state object
  StartupScene.ts                      renderer, passes, frame loop, quality, seeking, disposal
  choreography.ts                      arrival/ignition/hop samplers, hop lanes, convergence path tables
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

There is no second animation loop, no per-object timer, and no CSS animation driving the 3D. The DOM skip button and reduced-motion mark are CSS only.

### Geometry and material

- Extrusion and bevel are built once in `glyphGeometry.ts` from the generated outlines. Each glyph is centred on its own bounds and carries `uGlyphCenter`/`uGlyphSize`; the shader composes the shared word-space axis from `position.x + uGlyphCenter.x`.
- The beauty material is a custom `ShaderMaterial` with a `uStage` crossfade: matte ink on warm paper for the first 3.15 s, then the original dark mineral body, ember veins, hot perimeter, and white-hot core. On paper, the body is pulled toward the app ink; the copper survives in the bevel, rim, and the detached cut dot of the `i`.
- `i`'s dot is not painted on: `glyphGeometry.ts` measures it as an accent box relative to the glyph pivot, and the vertex shader lifts only the vertices above the stem gap (`uDotLift`). The fragment shader masks the dot for copper tinting and emission, so the dot can lag, hop, and glow on its own.
- `uSquash` is a cartoon scale around the glyph's own centre: contact compresses it vertically and widens it, flight stretches it. It is applied before the view transform, so it changes weight without changing the letter's identity.
- The reveal glint (0.06–0.92 of `uReveal`) is a narrow warm sweep that grazes the bevels and the raked top-left of the face. It never multiplies the body colour, so a letter never passes through grey on its way in.
- The velocity morph is done in **view space** and only during the final ~90 ms: `along` is the direction of the sampled convergence velocity, `across` is perpendicular. Glyphs stretch along their real motion, compress across it, and taper behind; they bank, yaw, and pitch but never tumble. During the gathering, the stretch stays at its resting value so solid stems never shear; when the morph starts, the stretch stays modest and the body fades into the emissive stream instead of tearing into dark shards.

### Selective bloom and trails

Two render layers are used: `GLOW_LAYER` for the emissive clone of the glyphs and particles, and the beauty scene for the rest. The glow scene is rendered into its own target, blurred by `UnrealBloomPass`, and added back in the composite. The effect is selective: only energy blooms, not the whole frame.

Trails are accumulated in a ping-pong `HalfFloat` target by drawing the emissive scene with a decaying history and a small camera-relative smear. The composite adds the history at `uTrailStrength`.

### Paper stage and contact shadows

The environment shader has two complete worlds and a `uStage` crossfade. The paper world is the app's ivory with a 24-dot grid, fibre grain, a warm top light, a soft copper bloom behind the wordmark, one elliptical contact shadow per glyph at a fixed floor, and one hairline pressure ripple per landing. Shadows and ripples are projected from the real glyph positions and the newest contact event, and shadows lose opacity as a letter rises, so a hop reads against the sheet instead of floating. The copper baseline rule is drawn in the same shader, outward from the centre, with a small diamond riding each end; it leaves with the paper stage. The composite grades paper with a direct sRGB transfer and only applies ACES once the stage has turned dark, which keeps the first 3.15 s at the app's actual ivory rather than a filmic grey.

The DOM tagline sits outside the canvas and follows the same title class as the rule: it fades in under the settled wordmark at 720ms and fades out 40ms before the gather beat. Its vertical position matches the paper rule at every aspect ratio (`calc(50% + min(14.415vw, 15vh) + 1.6vh + 9px)`).

Before the lazy intro chunk loads, `index.html` paints the same warm paper, dot grid and halo as `.intro-host` while the app is hidden behind it. Once the intro is active that prelude is removed, so the only opaque surface during the sequence is the canvas, and the transparent aperture reveals the real `#root` instead of a paper layer.

### Sound

`audio.ts` synthesises a short wooden thump, a filtered paper crackle, and two quiet copper partials at 3520 ms. Browsers block audio without a gesture, so the context is armed at scene creation and resumed on the first `pointerdown` or `keydown`. A small ink-and-copper speaker pill (“اضغط للصوت”) fades in at 1.25 s above the skip control and disappears once audio is unlocked or the dark stage begins; the whole screen is the tap target, so the pill never traps the gesture. If there is no interaction the impact is silent and the visual is unaffected. The sound has no external asset and no persistent toggle.

### Aperture and DOM reveal

The aperture is an SDF in `composite.ts`: a radial field with low-frequency harmonics, a fine white-gold rim, a vermilion inner fringe, and a quiet ember veil outside. It is **transparent inside**, so the real page shows through the canvas. The origin is the centre of `.app-frame`; the radius is expressed in viewport-height units and is normalised to the viewport corner distance (`hypot(aspect, 1) * 0.5 * 1.02 + 0.04`), so the opening fills the viewport only at the end of its beat on any aspect ratio. The portal tween runs 60ms after the aperture beat for 780ms with `power1.inOut`; the rim is strongest as the opening starts and fades out before the canvas unmounts. The DOM is never cloned, snapshotted, or scrolled: `#root` is inert and scroll-locked while the intro is active, and the overlay is removed from `document.body` after the aperture completes.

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

- Timeline position, play/pause, scrub, and 14 quick-seek points: 0, 250, 550, 1000, 1140, 1450, 1790, 2400, 3140, 3300, 3540, 3760, 4200, 4800ms.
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

The revised sequence was inspected in Chromium through the cloud preview at 390×844, 430×932, 320×568 and 1440×900, using `?introDebug=1&hud=0&v=N` with `window.__f3iIntro.seek(ms)` and `scrub(ms)`. Contact sheets were assembled across arrival, ignition, flight, gather, impact and aperture. Captures are development artefacts and are not shipped.

What was checked and what changed during this round:

- **Opening and arrival (0–1150ms):** at 0ms `f` is already visible above its home, so the first canvas frame is never blank or empty. `3` joins at +110ms and `i` at +230ms; all three are solid ink while falling. The old grey fade on `i` was traced to the reveal multiplier and then to an over-broad glint wave; the glint now only grazes bevels and the raked face, so `f`/`3`/`i` stay ink through their landing. The `i` dot is copper with its own lag and is measurable as a separate accent box.
- **Title card (580–1150ms):** the baseline rule draws outward with diamond tips, and the DOM tagline sits beneath it with a clear gap at 390px, 430px, 320px and 1440px. No horizontal overflow at 320px (`scrollWidth === 320`).
- **Ignition and hopscotch (1150–3150ms):** squash is now a brief spike at takeoff/contact, not a held compression. A geometry bug was found and fixed during QA: the second hop waypoint had been authored as a mirrored offset instead of home, which left the wordmark low and inward (over the tagline) before snapping back at 3150ms. Every track now ends at `(0, 0, 0)` and is covered by a test; snapshots at 3000/3080/3130/3150ms show the letters landing and staying home, clear of the tagline.
- **Gather and impact (3150–3820ms):** the first gather pass left dark shards and a gold rectangle at 3515–3520ms because three morphs and dims finished at different moments. Morph and dim now finish together at 3520ms, the body fades into a brighter ember stream, the accent copper fades with it, and the dot returns to the stem before the morph. The pre-impact cluster now reads as a compact warm light, then the core, sparks and a calmer shock front (lower flash, bloom and ambient peaks, glyph light spill turned off within ~150ms).
- **Aperture (3820–4800ms):** the prelude's `body::before` paper sheet was still above `#root` while `intro-pending` remained, so the portal revealed paper instead of the app; the prelude is now shown only while `intro-pending` is set and `intro-active` is not. The portal radius was also twice the corner distance, so it filled the screen halfway through the beat; it is now normalised to the corner distance and opens across 3880–4660ms. Frames at 4000/4060/4120/4200/4300/4400/4500/4560ms show the real underlay appearing through a growing organic window with a continuous rim; 320px, phone and 1440px desktop all show the app inside the opening.
- **Lifecycle:** a full non-debug run completed (`intro-seen`, overlay removed, `#root` not inert, `f3i:intro:v1` set, no console errors). The skip button (`114×40`, `aria-hidden=false`, `tabIndex=0`) removes the overlay and unlocks the app. A second home visit skips the intro via the session key. `prefers-reduced-motion` shows the static DOM wordmark over opaque paper and then reveals the app. Deep links (`#/verbs`) skip the intro without setting the session key. `tsc --noEmit` and `npm run check` cover the code and data gates; `scripts/test-core.ts` now asserts the 4.8s beats, end state, arrival landing/settle, hop start/home landing, convergence endpoints, ignition landing, the `i` accent box, and that GLSL argument lists contain no trailing comma. A trailing comma in the accent `mix()` compiled on the dev server but failed in the production build with `ERROR: 0:242: ')' : syntax error`; it is fixed and guarded by that test.

What was **not** checked:

- Real Android Chrome or iOS Safari, 90/120 Hz behaviour, thermal throttling, and hardware WebGL2 drivers. The cloud browser is desktop Chromium; in this VM it renders the scene at roughly 8 fps, so a non-debug playthrough runs in slow motion (the frame delta is capped at 120ms) and takes about 9–11s of wall time. The beat timing was therefore verified through deterministic `seek()` snapshots and the timeline tests, not by wall-clock playback on device.
- Audibility of the impact sound on a real device. The Web Audio path runs without throwing, but the cloud environment has no usable audio output and the context only starts after a gesture.
- WebGL context loss on hardware. The defensive path exists but was not forced on a physical device.
- The 1440×900 desktop walkthrough was sampled at 170/800/2600/4400ms with `seek`/`scrub`; intermediate desktop frames (especially the full impact flash) were not captured because each desktop frame takes tens of seconds in this VM.
- A frame-by-frame pixel comparison against the previous release. The visual was reviewed from sampled frames, not diffed.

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
