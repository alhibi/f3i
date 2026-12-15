# The f3i title sequence

The home page opens with a 4.8-second real-time title sequence. It is not a video, a GIF, a sprite sheet, or a Lottie file: every frame is rendered by WebGL2 from a single GSAP timeline, and the title opens onto the real React DOM.

This document covers the choreography, the rendering architecture, the debug inspector, the quality behaviour, and what has (and has not) been verified on device.

## Timeline

The wordmark is kept small and jewel-like: `emWorld` fits the wordmark inside 25% of the viewport width and 18% of its height (whichever constraint is tighter). All movement after arrival is expressed in a shared stage unit `S = min(halfWidth * 0.92, halfHeight * 0.95)` in world units, so the composition keeps the same shape on a 320px phone and a 1440px desktop.

| Time | Beat | What should read on screen |
|---:|---|---|
| 0–900ms | Emergence | Warm paper. `f` starts at 0ms, `3` at +90ms and `i` at +190ms; each arrival lasts 520ms. Each letter falls as a whole, crisp ink piece, lands once at 56% of its arrival with a short squash contact, rebounds a little and settles. The copper cut dot of `i` lags a beat behind its stem. From 500ms to 830ms the copper baseline rule draws outward with a small diamond at each tip; the DOM tagline «مرجع الألمانية اليومية» enters at 620ms. |
| 900–1500ms | Leaps | Two overlapping hops per letter over 600ms, staggered 0/40/80ms (`f`, `3`, `i`). Every hop has its own horizontal offset, depth offset and apex in stage units, and every hop lands back on the paper line: `f` throws left (−0.26S, lift 0.26S) then returns home; `3` hops nearly in place (lift 0.34S) then returns home; `i` throws right (+0.24S, lift 0.41S) then returns home. Take-off and landing gaussians give a brief squash impulse and the landing squash carries into the take-off. Each landing writes a paper ripple at its landing offset. All three letters finish at their exact home with zero velocity on the 1500ms beat. The tagline starts fading at 1160ms (320ms CSS fade) so the paper is clean for take-off. |
| 1500–3360ms | Bird play | The letters take off into one shared closed 3D loop of two full circuits in 1860ms (per-letter progress offsets 0/0.018/0.036 inside the sampler). A three-petal Lissajous curve with a lifted centre makes the letters weave over, under and around each other; a tempo curve `E(u)` gives darting speed bursts and soft glides. On the prototype sweep the loop stays within x ∈ [−0.74, 0.70]S, y ∈ [−0.02, 0.56]S, z ∈ [−0.24, 0.39]S, with a minimum horizontal pair distance of 0.324S (at u ≈ 0.48) and a 3D minimum of 0.514S. In the air each letter's attitude is one clean harmonic of the loop phase — bank, pitch and yaw fitted to the real loop velocity and clamped (see [Direction rules](#direction-rules)); the `i` dot floats against the climb, a light velocity stretch follows the direction of travel, and floor shadows slide right, widen and lighten as a letter rises. The camera pulls back to open the frame as the flock leaves the paper (1800ms) and then orbits right 7° with a 5° crane up while tracking the trio. The flight ends at zero speed, upright and hovering, exactly on the merge beat. |
| 3360–3600ms | Merge | A short inhale, then three quadratic swoops (`power2.in`, 220ms, starting +20ms) accelerate to the frame centre along a lateral bow; each letter shrinks 14% and leans into its path. The paper crossfades to the dark stage over 105ms starting at +55ms. Over the last ~80ms (starting at +160ms) the ink body and copper dot turn into a warm ember stream; morph and dim finish together at 3600ms, so no body survives into the collision. The camera pulls back a breath for 65ms, then pushes in hard to the collision point and banks slightly into the strike. |
| 3600–3860ms | Collision | A compact white-gold diamond core with a short glint, sparks and a directional shock front. Flash, bloom and ambient peaks are restrained so the stage clears within ~150ms. The camera absorbs the hit with one damped recoil (0.20 world units, peak ~95ms) and a small damped roll wobble, with no cut. |
| 3860–4800ms | Aperture | The organic SDF aperture starts at 3920ms and opens over 780ms with a near-linear in-out curve. Its maximum radius is derived from the viewport corner distance, so it reaches the corners only at the end of the beat rather than halfway through. The rim peaks early and fades by 4780ms; the camera eases back to its exact neutral pose by 4760ms and holds; the last frame is fully transparent and the overlay is removed. |

The canonical beat boundaries live in `StartupTimeline.ts`; nothing in the scene hard-codes a second timeline.

## Direction rules

Every camera move and rotation is derived from the rules in `direction.ts` (the camera track) and the attitude samplers in `choreography.ts`, from the same timeline time as the motion. Nothing is tuned per frame.

### Animation principles

- **Anticipation** — each leap crouches before take-off: a squash impulse, a nose-down pitch and a small lean against the horizontal jump, peaking about 20ms before lift-off (gaussian σ 22ms).
- **Action** — the hop's arc drives the airborne pose. Bank and yaw follow the hop's horizontal share and peak over the apex (`sin` of the arc); the nose lifts on the climb and dips on the fall (`cos` of the arc). A near-vertical hop therefore stays level instead of nodding sharply.
- **Follow-through** — after each contact a letter keeps a small nose-down (0.09 rad), banked settle that decays over ~60ms; the last landing's settle carries into the first frames of flight with the same value, so the hand-over is continuous. The camera recoils after the hit; the camera settles one beat behind each move.
- **Overlap** — letters leave on the 0/40/80ms stagger, the `i` dot trails its stem, and the attitude envelope lets rotation ease in after take-off and out before contact.
- **Home pose** — the small authored home tilt is the base pose; rule-driven attitude is composed on top of it (`homeQuaternion * dynamic`), so phases hand over without a blend pop.
- **Limits** — every axis is clamped. Flight: bank 0.55 rad (31.5°), pitch 0.26 (15°), yaw 0.34 (19.5°). Leaps: bank 0.26 (15°), pitch 0.22 (12.6°), yaw 0.30 (17°). Merge: bank 0.12, pitch 0.16, yaw 0.14. No letter tumbles.

### Flight attitude law

The play loop's raw velocity is not smooth enough to drive rotation directly: its tight bends flip the raw turn rate within about 20ms. Instead each axis is **one first harmonic of the loop phase θ** (two circuits per flight): `axis = sinCoef · sin θ + cosCoef · cos θ`. The coefficients are the least-squares fit of the real velocity-driven pose over the loop (turn rate → bank, climb → pitch, horizontal travel → yaw), scaled so bank and yaw approach their limits and the small natural pitch is lifted to a readable nod. Every glyph inherits the law through its own phase offset, so the three letters bank out of step like a chasing flock.

| Axis | sin θ | cos θ | Limit |
|---|---:|---:|---:|
| bank (roll) | 0.2131 | −0.5075 | ±0.55 rad |
| pitch | −0.1305 | −0.1514 | ±0.26 rad |
| yaw | 0.1703 | −0.2941 | ±0.34 rad |

The envelope is `smooth(u / 0.14) · (1 − smooth((u − 0.88) / 0.12))`, so every axis is exactly level at take-off (u = 0) and at the final hover (u = 1). On the 1800-step sweep the attitude changes by at most 0.036 rad per 0.002 progress, touches its limit at most ~12% of the time, and makes one clean cycle per circuit (measured: ±0.55 bank, ±0.20 pitch, ±0.34 yaw).

### Camera

One shot per story beat, no cuts. Keys use smootherstep, so the camera has zero velocity on every key: it settles on each beat and on the take-off pull-back before the orbit begins.

| Time | Shot | Move |
|---:|---|---|
| 0–900ms | Establish on paper | Push in from 6.40 to 6.12 with a gentle 2.2° crane down and 2.2° drift left onto the wordmark. |
| 900–1500ms | Leap tilt | Push in to 5.95, dip the lens line to −1.2° elevation, lift the target by 0.06 S; the frame follows the leaps. |
| 1500–3360ms | Orbit the flock | Pull back to 6.46 by 1800ms to open the frame for the whole loop, then one continuous orbit right from −2.4° to +4.6° with elevation 0.2° → 5.0°; the operator tracks the trio. |
| 3360–3600ms | Inhale and strike | Ease back to 6.58 for 65ms, then push in hard to 5.20 at the centre with a 1.7° bank. |
| 3600–3860ms | Shock settle | One damped recoil along the view axis (0.20 world units, τ 95ms) and one damped roll wobble (0.022 rad, τ 70ms, period 190ms), both starting at zero with zero slope. |
| 3860–4800ms | Pull back to neutral | Ease back to 6.40 / 0° / 0° by 4760ms and hold. |

- **Neutral pose** — position (0, 0, 6.4), target origin, roll 0 at 0ms and from 4760ms; the aperture opens onto the untouched app.
- **Operator track** — the target pans after the trio's centroid with a capped weight: 0 on paper, 0.14 in the leaps, 0.36 in the play loop, released to 0 over the 180ms before the strike.
- **Bank** — `roll = clamp(yawRate × 0.08s, ±0.03 rad)` plus the impact wobble: a still camera is level, the orbit banks at most ~0.7°, and only the strike reaches the 0.03 rad clamp.
- **Continuity** — at 4ms steps the largest camera position step is 0.064 world units (strike), the largest target step is 0.011, and the largest roll step is 0.005 rad.
- **Framing** — with the real glyph positions, the operator track and the orbit, the worst bounding-sphere margin at 520–3580ms is 0.128 NDC (6.4% of the viewport width) on 390×844 and 320×568, and 0.354 NDC (17.7% of the height) on 1440×900. The test uses a conservative 1.08× bounding sphere around each glyph.
- **Impact** — distance at the hit is 5.20, the recoil peaks at 5.44 near 3750ms, and the camera is settled before the aperture opens (|roll| < 0.01 rad at 3860ms).

### 3D appearance

- **Fixed studio rig in view space** — the lights never move; rotation alone sweeps them over the form. Key: warm ivory from upper-left front `(-0.46, 0.68, 0.57)`. Fill: soft bounce from lower right `(0.74, -0.24, 0.63)`. Rim: warm back light from upper right `(0.42, 0.38, -0.82)`. Under: paper bounce from below `(-0.08, -1.0, 0.22)`.
- **Ink face** — the printed face stays matte ink: wrapped key, fill and bounce with the rake gradient and grain. Tight specular only touches metal, never the ink face.
- **Copper edge** — the chamfer and the straight extrusion walls are copper with metal shading from the same rig, three broad studio reflection strips (reflection vector against three light strips) and two specular lobes (tight 140, broad 28). When a letter banks or pitches, its side walls catch the light and flash copper.
- **Copper i-dot** — the cut dot uses the same copper model with a stronger reflection, so it reads as a small solid gem.
- **Shadows follow the light** — a light from upper left casts each contact shadow up to 0.10 S to the right as the letter lifts; higher letters get a 35% wider, softer shadow whose opacity drops from 0.20 to 0.055. Height reads against the sheet instead of floating.

## Architecture

```text
src/components/StartupExperience.tsx   lifecycle, session gate, skip, fallback, HUD, debug API
src/styles/startup.css                 overlay, skip, reduced-motion mark, failure panel, HUD
src/features/startup/
  StartupTimeline.ts                   GSAP timeline and the single state object
  StartupScene.ts                      renderer, passes, frame loop, quality, seeking, disposal
  direction.ts                         camera shots and track, tracking weights, attitude limits and coefficients
  choreography.ts                      arrival, leap, bird-flight and convergence samplers; leap attitude; flight/merge attitude; path tables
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

Analytic motion (arrival, leaps, bird play, convergence path) and its attitude live in `choreography.ts`; the camera track lives in `direction.ts`. Both are sampled from the same timeline time. Nothing is integrated frame to frame, so the motion is identical at any frame rate and the debug seek is exact.

There is no second animation loop, no per-object timer, and no CSS animation driving the 3D. The DOM skip button and reduced-motion mark are CSS only.

### Geometry and material

- Extrusion and bevel are built once in `glyphGeometry.ts` from the generated outlines. Each glyph is centred on its own bounds and carries `uGlyphCenter`/`uGlyphSize`; the shader composes the shared word-space axis from `position.x + uGlyphCenter.x`.
- The beauty material is a custom `ShaderMaterial` with a `uStage` crossfade: matte ink on warm paper for the first 3.36 s, then the dark mineral body, ember veins, hot perimeter, and white-hot core. On paper, the body is pulled toward the app ink; the copper edge, studio reflections and the detached cut dot of the `i` carry the three-dimensional read (see [3D appearance](#3d-appearance)).
- `i`'s dot is not painted on: `glyphGeometry.ts` measures it as an accent box relative to the glyph pivot, and the vertex shader lifts only the vertices above the stem gap (`uDotLift`). The fragment shader masks the dot for copper tinting and emission, so the dot can lag the arrival, float after the stem on each leap, counter the climb in flight, and glow on its own.
- `uSquash` is a brief spring scale around the glyph's own centre, clamped to 0.72–1.28: contact compresses it vertically and widens it, hops stretch it slightly in the air, and the flight adds a small landing carry. It is applied before the view transform, so it changes weight without changing the letter's identity.
- The reveal glint (0.06–0.92 of `uReveal`) is a narrow warm sweep that grazes the bevels and the raked top-left of the face. It never multiplies the body colour, so a letter never passes through grey on its way in.
- The velocity morph is done in **view space** and only during the final ~80 ms of the merge: `along` is the direction of the sampled convergence velocity, `across` is perpendicular. Glyphs stretch along their real motion, compress across it, and taper behind; they bank, yaw, and pitch but never tumble. For the whole bird play each letter stretches modestly along its sampled velocity (0.012 at rest up to 0.077 on a fast dart); leaps and the merge keep the letters solid so stems never shear, and when the morph starts the body fades into the emissive stream instead of tearing into dark shards.

### Selective bloom and trails

Two render layers are used: `GLOW_LAYER` for the emissive clone of the glyphs and particles, and the beauty scene for the rest. The glow scene is rendered into its own target, blurred by `UnrealBloomPass`, and added back in the composite. The effect is selective: only energy blooms, not the whole frame.

Trails are accumulated in a ping-pong `HalfFloat` target by drawing the emissive scene with a decaying history and a small camera-relative smear. The composite adds the history at `uTrailStrength`. In bird play the trail is kept low (0.16) so the paper stays clean and the loops read as flight paths rather than smears.

### Paper stage and contact shadows

The environment shader has two complete worlds and a `uStage` crossfade. The paper world is the app's ivory with a 24-dot grid, fibre grain, a warm top light, a soft copper bloom behind the wordmark, one elliptical contact shadow per glyph at a fixed floor, and one hairline pressure ripple per landing (the arrival and each leap, placed at the landing offset). Shadows and ripples are projected from the real glyph positions and the newest contact event through the live camera, so the camera orbit and the letters' depth move the shadows in parallax. Shadow height is measured relative to the resting line in stage units; as a letter lifts its shadow slides up to 0.10 S to the right (light from upper left), widens 35% and fades from 0.20 to 0.055, so a hop or a swoop reads against the sheet instead of floating. The copper baseline rule is drawn in the same shader, outward from the centre, with a small diamond riding each end; it leaves with the paper stage. The composite grades paper with a direct sRGB transfer and only applies ACES once the stage has turned dark, which keeps the first 3.36 s at the app's actual ivory rather than a filmic grey.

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

The direction revision was inspected in Chromium through the cloud preview on the production build of this round, using `?intro=1&introDebug=1&hud=0&v=N` with deterministic `window.__f3iIntro.seek(ms)` and clean pages (service worker unregistered, caches cleared) at:

- 390×844: 650, 1050, 1400, 1800, 2400, 3000, 3340, 3500, 3600, 3620, 3650, 3680, 3700, 3720, 4300ms.
- 320×568: 650, 1200, 2400, 3500ms.
- 1440×900: 650, 2400ms.

Captures are development artefacts and are not shipped.

What was checked this round:

- **Title card and framing:** at 390×844 `emWorld` is 0.397 (25% of the width); at 320×568 it is 0.484; at 1440×900 it is height-limited at 18% of the height (0.845). The 650ms frame shows the wordmark, copper rule and tagline with clear space at all three sizes; the tagline top sits 25px below the rule at 1440×900 (measured from the DOM rect and the rule's projected y). No horizontal overflow at 390px.
- **Camera:** the debug snapshots at the sampled frames match the key table: establish 6.157 at 650ms, leaps 5.958 at 1400ms, play 6.46 at 1800ms, orbit to +4.6° azimuth / 5.0° elevation at 3340ms, strike 5.20 at 3600ms, recoil 5.429 at 3700ms, and 5.83 on the way back at 4300ms. The 1050, 1400, 1800, 2400, 3000 and 3340 frames show the camera settling on each beat and the orbit opening the frame; no sampled frame clips a letter at 390, 320 or 1440. The test asserts the shot boundaries, neutral ends, zero-velocity keys, continuity, tracking weights, recoil peak and settle, and the framing margins.
- **Rotation:** the 1050/1400 leap frames show the anticipation lean and the landing settle; the 1800/2400/3000 play frames show the three letters banked out of step with visible copper side walls, and the 3340 hover frame is level. The test sweeps the flight law at 1800 steps and the leaps at 2ms steps: flight bank/pitch/yaw stay within ±0.55/±0.26/±0.34 rad with a max step of 0.036 rad per 0.002 progress and one clean cycle per circuit; leap steps stay below 0.023 rad per 2ms; the merge starts at zero attitude and stays below 0.01 rad per step.
- **3D appearance:** the 2400 and 3000 frames show the matte ink face against the copper chamfer and straight extrusion walls, with the studio reflection strips and the copper i-dot; the 1050/1400 frames show the same material on the paper stage. The shader test guards the view-space rig names and the copper reflection code. The shadows in the 1050/1800/2400 frames sit right of each letter, wider and lighter with height.
- **Impact and aperture:** 3600ms is the flash peak (a broad warm bloom); 3620ms shows the white-gold core with rays, 3650–3720ms the sparks, and 4300ms the real app through the organic aperture. The camera recoil is visible as a slightly wider frame at 3700ms and is settled by 3860ms.
- **Lifecycle (re-run on this build):** a full non-debug run completed in 8.7s (`intro-seen` set, overlay removed, `#root` unlocked, `f3i:intro:v1 = '1'`, canvas count 0 after disposal, no horizontal overflow). The normal preview run logged only the two known 403 responses for `manifest.webmanifest` from the signed private preview host; the manifest is part of `dist` and is not loaded by the intro.
- **Tests and docs:** `npm run typecheck`, `npm run test:core` and `npm run check` pass. `scripts/test-core.ts` now also asserts the camera shots/keys/neutral pose, zero-velocity keys, 4ms continuity, orbit bank clamp, tracking weights, recoil peak and settle, framing on 390×844 / 320×568 / 1440×900, the flight/leap/merge attitude limits and steps, and that the glyph shader keeps the view-space three-point rig and copper reflections.

What was **not** checked:

- Real Android Chrome or iOS Safari, 90/120Hz behaviour, thermal throttling, and hardware WebGL2 drivers. The cloud browser is desktop Chromium. Motion continuity was verified through deterministic `seek()` frames and the sampler tests in `scripts/test-core.ts`; the rendered motion was not judged frame-by-frame at 60fps on a device.
- Audibility of the impact sound on a real device. The Web Audio path is unchanged this round and was not re-auditioned; the cloud environment has no usable audio output.
- WebGL context loss on hardware. The defensive path exists but was not forced on a physical device.
- Desktop 1440×900 was sampled only at 650 and 2400ms this round; the desktop leap, merge, impact and aperture frames were not recaptured because each desktop frame is slow in this VM. 430×932 was checked in an earlier round and was not recaptured.
- A frame-by-frame pixel comparison against the previous release. The visual was reviewed from sampled frames, not diffed.
- The production site `https://de.freebuff.site` at the time of writing this document; the build was verified on the local preview first and is published after these checks.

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
