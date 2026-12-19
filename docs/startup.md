# The K3 title sequence

The home page opens with a 4.8-second real-time title sequence. It is not a video, a GIF, a sprite sheet, or a Lottie file: every frame is rendered by WebGL2 from a single GSAP timeline, and the title opens onto the real React DOM.

This document covers the choreography, the rendering architecture, the debug inspector, the quality behaviour, and what has (and has not) been verified on device.

## Timeline

The mark is kept small and jewel-like: `emWorld` fits the mark inside 24% of the viewport width and 17% of its height (whichever constraint is tighter). All movement after arrival is expressed in a shared stage unit `S = min(halfWidth * 0.92, halfHeight * 0.95)` in world units, so the composition keeps the same shape on a 320px phone and a 1440px desktop.

The cast is the K3 mark itself, «Der Dreiklang»: the three voices — `klang` (ink), `kontext` (vermilion) and `kultur` (gold) — and the Tone (`der Ton`), a small copper diamond at the mark centre. At rest each voice sits exactly where the flat mark puts it: the lobe outlines come from the same geometry source as `BrandMark` (`scripts/lib/k3-mark.mjs`), so the 3D bodies assemble into the real mark on the paper and the handoff to the DOM mark is seamless.

| Time | Beat | What should read on screen |
|---:|---|---|
| 0–900ms | Emergence | Warm paper. `klang` starts at 0ms, `kontext` at +90ms and `kultur` at +190ms; each arrival lasts 520ms. Each voice falls as a whole, crisp body printed in its band's ink, lands once at 56% of its arrival with a short squash contact, rebounds a little and settles into place around the Tone. From 380ms to 820ms the Tone wakes at the mark centre as a small copper diamond and takes the reveal glint; from 500ms to 830ms the copper hairline rule draws outward to 58% of the mark width with a small diamond at each tip; the DOM tagline «مرجع الألمانية اليومية» enters at 620ms. |
| 900–1500ms | Leaps | Two overlapping hops per voice over 600ms, staggered 0/40/80ms (`klang`, `kontext`, `kultur`). Every hop has its own horizontal offset, depth offset and apex in stage units, and every hop lands back on the paper line: `klang` throws right (+0.20S, lift 0.28S) then returns home; `kontext` throws left (−0.24S, lift 0.34S) then returns home; `kultur` throws right (+0.20S, lift 0.40S) then returns home. Take-off and landing gaussians give a brief squash impulse and the landing squash carries into the take-off. Each landing writes a paper ripple at its landing offset. All three voices finish at their exact home with zero velocity on the 1500ms beat, and the Tone holds the mark centre through the play, warming with the ignitions. The tagline starts fading at 1160ms (320ms CSS fade) so the paper is clean for take-off. |
| 1500–3360ms | Bird play | The voices take off into one shared closed 3D loop of two full circuits in 1860ms (per-voice progress offsets 0/0.018/0.036 inside the sampler). A three-petal Lissajous curve with a lifted centre makes the voices weave over, under and around each other; a tempo curve `E(u)` gives darting speed bursts and soft glides. On the prototype sweep the loop stays within x ∈ [−0.74, 0.70]S, y ∈ [−0.02, 0.56]S, z ∈ [−0.24, 0.39]S, with a minimum horizontal pair distance of 0.324S (at u ≈ 0.48) and a 3D minimum of 0.514S. In the air each voice's attitude is one clean harmonic of the loop phase — bank, pitch and yaw fitted to the real loop velocity and clamped (see [Direction rules](#direction-rules)); a light velocity stretch follows the direction of travel, and floor shadows slide right, widen and lighten as a voice rises. The Tone stays at the still centre of the mark, bobbing and swaying a few degrees, while the three voices wheel around it. The camera pulls back to open the frame as the flock leaves the paper (1800ms) and then orbits right 7° with a 5° crane up while tracking the trio. The flight ends at zero speed, upright and hovering, exactly on the merge beat. |
| 3360–3600ms | Merge | A short inhale, then three quadratic swoops (`power2.in`, 220ms, starting +20ms) accelerate to the frame centre along a lateral bow; each voice shrinks 14% and leans into its path (the Tone shrinks 20%). The paper crossfades to the dark stage over 105ms starting at +55ms. Over the last ~80ms (starting at +160ms) each printed body and the copper Tone turn into a warm ember stream; morph and dim finish together at 3600ms, so no body survives into the collision. The camera pulls back a breath for 65ms, then pushes in hard to the collision point and banks slightly into the strike. |
| 3600–3860ms | Collision | A compact white-gold diamond core with a short glint, sparks and a directional shock front. Flash, bloom and ambient peaks are restrained so the stage clears within ~150ms. The camera absorbs the hit with one damped recoil (0.20 world units, peak ~95ms) and a small damped roll wobble, with no cut. |
| 3860–4800ms | Handoff | The aperture origin glides from the frame centre to the home search field over 3880–4020ms; the aperture becomes visible at 3920ms and the organic opening grows from the search field over 780ms (portal 3920–4700ms) until it covers the viewport. The masthead period of `K3.` is held behind a small organic seal (radius 0.0175 height units) from 3920ms; the copper ember — the last object to arrive — leaves the collision at 3890ms, arcs to the brand dot and lands at 4590ms, the seal collapses into the dot by 4600ms, and the ember cools to the brand vermilion and fades by 4740ms. Only the fading rim remains until 4780ms; the camera eases back to its exact neutral pose by 4760ms and holds; the last frame is fully transparent and the overlay is removed. |

The canonical beat boundaries live in `StartupTimeline.ts`; nothing in the scene hard-codes a second timeline.

## Direction rules

Every camera move and rotation is derived from the rules in `direction.ts` (the camera track) and the attitude samplers in `choreography.ts`, from the same timeline time as the motion. Nothing is tuned per frame.

### Animation principles

- **Anticipation** — each leap crouches before take-off: a squash impulse, a nose-down pitch and a small lean against the horizontal jump, peaking about 20ms before lift-off (gaussian σ 22ms).
- **Action** — the hop's arc drives the airborne pose. Bank and yaw follow the hop's horizontal share and peak over the apex (`sin` of the arc); the nose lifts on the climb and dips on the fall (`cos` of the arc). A near-vertical hop therefore stays level instead of nodding sharply.
- **Follow-through** — after each contact a voice keeps a small nose-down (0.09 rad), banked settle that decays over ~60ms; the last landing's settle carries into the first frames of flight with the same value, so the hand-over is continuous. The camera recoils after the hit; the camera settles one beat behind each move.
- **Overlap** — voices leave on the 0/40/80ms stagger, and the attitude envelope lets rotation ease in after take-off and out before contact.
- **Home pose** — the small authored home tilt is the base pose; rule-driven attitude is composed on top of it (`homeQuaternion * dynamic`), so phases hand over without a blend pop.
- **Limits** — every axis is clamped. Flight: bank 0.55 rad (31.5°), pitch 0.26 (15°), yaw 0.34 (19.5°). Leaps: bank 0.26 (15°), pitch 0.22 (12.6°), yaw 0.30 (17°). Merge: bank 0.12, pitch 0.16, yaw 0.14. No voice tumbles.

### Flight attitude law

The play loop's raw velocity is not smooth enough to drive rotation directly: its tight bends flip the raw turn rate within about 20ms. Instead each axis is **one first harmonic of the loop phase θ** (two circuits per flight): `axis = sinCoef · sin θ + cosCoef · cos θ`. The coefficients are the least-squares fit of the real velocity-driven pose over the loop (turn rate → bank, climb → pitch, horizontal travel → yaw), scaled so bank and yaw approach their limits and the small natural pitch is lifted to a readable nod. Every voice inherits the law through its own phase offset, so the three voices bank out of step like a chasing flock.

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
| 0–900ms | Establish on paper | Push in from 6.40 to 6.12 with a gentle 2.2° crane down and 2.2° drift left onto the mark. |
| 900–1500ms | Leap tilt | Push in to 5.95, dip the lens line to −1.2° elevation, lift the target by 0.06 S; the frame follows the leaps. |
| 1500–3360ms | Orbit the flock | Pull back to 6.46 by 1800ms to open the frame for the whole loop, then one continuous orbit right from −2.4° to +4.6° with elevation 0.2° → 5.0°; the operator tracks the trio. |
| 3360–3600ms | Inhale and strike | Ease back to 6.58 for 65ms, then push in hard to 5.20 at the centre with a 1.7° bank. |
| 3600–3860ms | Shock settle | One damped recoil along the view axis (0.20 world units, τ 95ms) and one damped roll wobble (0.022 rad, τ 70ms, period 190ms), both starting at zero with zero slope. |
| 3860–4800ms | Pull back to neutral | Ease back to 6.40 / 0° / 0° by 4760ms and hold. |

- **Neutral pose** — position (0, 0, 6.4), target origin, roll 0 at 0ms and from 4760ms; the aperture opens onto the untouched app.
- **Operator track** — the target pans after the trio's centroid with a capped weight: 0 on paper, 0.14 in the leaps, 0.36 in the play loop, released to 0 over the 180ms before the strike.
- **Bank** — `roll = clamp(yawRate × 0.08s, ±0.03 rad)` plus the impact wobble: a still camera is level, the orbit banks at most ~0.7°, and only the strike reaches the 0.03 rad clamp.
- **Continuity** — at 4ms steps the largest camera position step is 0.064 world units (strike), the largest target step is 0.011, and the largest roll step is 0.005 rad.
- **Framing** — with the real mark voices, the operator track and the orbit, the worst bounding-sphere margin at 520–3580ms is 0.114 NDC (5.7% of the viewport width) on 390×844 and 320×568, and 0.403 NDC (20.2% of the height) on 1440×900. The test uses a conservative 1.08× bounding sphere around each voice.
- **Impact** — distance at the hit is 5.20, the recoil peaks at 5.44 near 3750ms, and the camera is settled before the aperture opens (|roll| < 0.01 rad at 3860ms).

### 3D appearance

- **Fixed studio rig in view space** — the lights never move; rotation alone sweeps them over the form. Key: warm ivory from upper-left front `(-0.46, 0.68, 0.57)`. Fill: soft bounce from lower right `(0.74, -0.24, 0.63)`. Rim: warm back light from upper right `(0.42, 0.38, -0.82)`. Under: paper bounce from below `(-0.08, -1.0, 0.22)`.
- **Ink face** — each printed face stays matte: wrapped key, fill and bounce with the rake gradient and grain. Each voice wears the ink of its band — `klang` `#1D1812`, `kontext` `#992B24`, `kultur` `#A47F45` — and the Tone wears a brighter copper `#C08A45`. Tight specular only touches metal, never the printed face.
- **Copper edge** — the chamfer and the straight extrusion walls are copper with metal shading from the same rig, three broad studio reflection strips (reflection vector against three light strips) and two specular lobes (tight 140, broad 28). When a voice banks or pitches, its side walls catch the light and flash copper.
- **Tone** — the copper diamond is a fourth, smaller extruded body in the same material with the stronger metal reflection, so it reads as a small solid gem at the centre of the mark while the voices play around it.
- **Shadows follow the light** — a light from upper left casts each contact shadow up to 0.10 S to the right as the voice lifts; higher voices get a 35% wider, softer shadow whose opacity drops from 0.20 to 0.055. Height reads against the sheet instead of floating.

## Architecture

```text
src/components/StartupExperience.tsx   lifecycle, session gate, skip, fallback, HUD, debug API
src/styles/startup.css                 overlay, skip, reduced-motion mark, failure panel, HUD
src/features/startup/
  StartupTimeline.ts                   GSAP timeline and the single state object
  StartupScene.ts                      renderer, passes, frame loop, quality, seeking, disposal
  direction.ts                         camera shots and track, tracking weights, attitude limits and coefficients
  choreography.ts                      arrival, leap, bird-flight and convergence samplers; leap attitude; flight/merge attitude; path tables
  handoff.ts                           final handoff: measured anchors, aperture origin and cover, brand seal, copper ember
  domAnchors.ts                        DOM reads of the home screen: search centre, masthead period ink, entrance offset
  glyphGeometry.ts                     extrusion, bevels, per-body fragments and mark metrics (three voices + the Tone)
  glyphOutlines.generated.ts           generated mark outlines in 3D-ready contours (do not edit by hand)
  materials/glyphMaterial.ts           shared body uniforms, per-voice ink and the copper Tone ink
  shaders/glyph.ts                     ink-on-paper / mineral material, ignition, velocity morph into light, glow pass
  shaders/environment.ts               paper stage, dot grid, contact shadows, ripples, hairline rule, dark backdrop
  shaders/particles.ts                 atmosphere, sparks, compact diamond impact core
  shaders/composite.ts                 bloom/trail composite, paper grade / ACES, shock front, aperture, brand seal, copper ember
  audio.ts                             gesture-gated synthesised impact
  portal/ImpactCore.ts                 impact core mesh
  particles/Atmosphere.ts              ambient dust
  particles/Fragments.ts               per-glyph fragment cloud
```

### One state, one frame loop

`StartupTimeline` writes a single `IntroState` through GSAP tweens. `StartupScene` owns exactly one `requestAnimationFrame` loop, computes motion from the **elapsed timeline time** (not frame deltas), updates the view matrices, uploads the uniforms, and renders. Seeking for the debug inspector uses the same path: pause the timeline, set its time, apply the timeline state, and render once. View geometry (`computeFrame()`) is recomputed only on resize, since it depends on the viewport, not on time.

Analytic motion (arrival, leaps, bird play, convergence path) and its attitude live in `choreography.ts`; the camera track lives in `direction.ts`; the final handoff lives in `handoff.ts`. All are sampled from the same timeline time. Nothing is integrated frame to frame, so the motion is identical at any frame rate and the debug seek is exact.

There is no second animation loop, no per-object timer, and no CSS animation driving the 3D. The DOM skip button and reduced-motion mark are CSS only.

### Geometry and material

- Extrusion and bevel are built once in `glyphGeometry.ts` from the generated outlines — one solid per voice plus `buildTonAsset()` for the Tone. Each body is centred on its own bounds and carries `uGlyphCenter`/`uGlyphSize`; the shader composes the shared mark-space axis from `position.x + uGlyphCenter.x`.
- The beauty material is a custom `ShaderMaterial` with a `uStage` crossfade: matte ink on warm paper for the first 3.36 s, then the dark mineral body, ember veins, hot perimeter, and white-hot core. On paper, each face is printed in its band's ink; the copper edge and studio reflections carry the three-dimensional read (see [3D appearance](#3d-appearance)).
- The Tone is not painted on: `buildTonAsset()` extrudes the mark's copper diamond from the same source, and `StartupScene` keeps it at the frame origin for the whole paper stage. It is driven by the same GSAP timeline as the voices (`tonReveal` 380–820ms, `tonMorph` and `tonDim` on the last 80ms before impact, all on `IntroState`), and it also joins the adaptive-DPR update through the shared body rig. It wakes as the hairline rule draws, warms with the ignitions, bobs and sways a few degrees in place, leans with the merge tension, shrinks 20% during the gather and turns to light with the voices. Its glow variant carries a slightly higher gain, so the centre of the mark stays a quiet ember through the play.
- `uSquash` is a brief spring scale around the body's own centre, clamped to 0.72–1.28: contact compresses it vertically and widens it, hops stretch it slightly in the air, and the flight adds a small landing carry. It is applied before the view transform, so it changes weight without changing the voice's identity.
- The reveal glint (0.06–0.92 of `uReveal`) is a narrow warm sweep that grazes the bevels and the raked top-left of the face. It never multiplies the body colour, so a voice never passes through grey on its way in.
- The velocity morph is done in **view space** and only during the final ~80 ms of the merge: `along` is the direction of the sampled convergence velocity, `across` is perpendicular. Bodies stretch along their real motion, compress across it, and taper behind; they bank, yaw, and pitch but never tumble. For the whole bird play each voice stretches modestly along its sampled velocity (0.012 at rest up to 0.077 on a fast dart); leaps and the merge keep the voices solid so edges never shear, and when the morph starts the body fades into the emissive stream instead of tearing into dark shards.

### Selective bloom and trails

Two render layers are used: `GLOW_LAYER` for the emissive clone of the glyphs and particles, and the beauty scene for the rest. The glow scene is rendered into its own target, blurred by `UnrealBloomPass`, and added back in the composite. The effect is selective: only energy blooms, not the whole frame.

Trails are accumulated in a ping-pong `HalfFloat` target by drawing the emissive scene with a decaying history and a small camera-relative smear. The composite adds the history at `uTrailStrength`. In bird play the trail is kept low (0.16) so the paper stays clean and the loops read as flight paths rather than smears.

### Paper stage and contact shadows

The environment shader has two complete worlds and a `uStage` crossfade. The paper world is the app's ivory with a 24-dot grid, fibre grain, a warm top light, a soft copper bloom behind the mark, one elliptical contact shadow per voice at a fixed floor, and one hairline pressure ripple per landing (the arrival and each leap, placed at the landing offset). Shadows and ripples are projected from the real body positions and the newest contact event through the live camera, so the camera orbit and the voices' depth move the shadows in parallax. Shadow height is measured relative to the resting line in stage units; as a voice lifts its shadow slides up to 0.10 S to the right (light from upper left), widens 35% and fades from 0.20 to 0.055, so a hop or a swoop reads against the sheet instead of floating. The copper hairline rule is drawn in the same shader, outward from the centre to 58% of the mark width, with a small diamond riding each end; it leaves with the paper stage. The composite grades paper with a direct sRGB transfer and only applies ACES once the stage has turned dark, which keeps the first 3.36 s at the app's actual ivory rather than a filmic grey.

The DOM tagline sits outside the canvas and follows the same title class as the rule: it fades in under the settled mark at 620ms (320ms opacity, 420ms rise) and fades out from 1160ms, 340ms before take-off, so it is gone before the voices leave the paper. Its vertical position matches the paper rule at every aspect ratio: `calc(50% + min(11.89vw, 8.5vh) + 1.6vh + 9px)`, where the `min()` is the half-height of the small mark. The reduced-motion screen shows the static lockup — `BrandMark`, `K3.`, the rule and the same tagline — at the same small proportions.

Before the lazy intro chunk loads, `index.html` paints the same warm paper, dot grid and halo as `.intro-host` while the app is hidden behind it. Once the intro is active that prelude is removed, so the only opaque surface during the sequence is the canvas, and the transparent aperture reveals the real `#root` instead of a paper layer.

### Sound

`audio.ts` synthesises a short wooden thump, a filtered paper crackle, and two quiet copper partials at 3600 ms (`BEAT_MS.impact`). Browsers block audio without a gesture, so the context is armed at scene creation and resumed on the first `pointerdown` or `keydown`. A small ink-and-copper speaker pill (“اضغط للصوت”) fades in at 1.25 s above the skip control and disappears once audio is unlocked or the dark stage begins; the whole screen is the tap target, so the pill never traps the gesture. If there is no interaction the impact is silent and the visual is unaffected. The sound has no external asset and no persistent toggle.

### Aperture and DOM reveal

The aperture is an SDF in `composite.ts`: a radial field with low-frequency harmonics, a fine white-gold rim, a vermilion inner fringe, and a quiet ember veil outside. It is **transparent inside**, so the real page shows through the canvas. The portal tween runs 60ms after the aperture beat for 780ms with `power1.inOut` (3920–4700ms); the rim is strongest as the opening starts and fades out before the canvas unmounts. The DOM is never cloned, snapshotted, or scrolled: `#root` is inert and scroll-locked while the intro is active, and the overlay is removed from `document.body` after the aperture completes.

### Handoff to the page

The last chord lives in `handoff.ts` as pure functions of timeline time (composite UV, distances in screen-height units), so it is exact under `seek()` and identical at any frame rate; the only DOM reads live in `domAnchors.ts`. `StartupScene` measures the real home screen from 3700ms (`HANDOFF.measureAt`), keeps re-reading through the pre-aperture window, and freezes the anchors once the aperture is visible, so the seal and the ember can never jump mid-flight; a resize releases them again. A paused debug seek waits for pending fonts and the lazy home route (re-reading on the next frames, up to fifteen seconds) before it freezes, so a fresh jump straight to a late time still lands on the dot. The portal delay is read from `PORTAL_DELAY_MS` in `StartupTimeline.ts`, so `HANDOFF.apertureVisibleAt` and the GSAP tween cannot drift apart.

- **Anchors** — the search anchor is the centre of the `.search-field` rect. The brand anchor is the ink centre of the period in the masthead `K3.`: `measureDotInk()` reads the period's ink box with canvas `measureText` (`actualBoundingBoxAscent/Descent/Left/Right`) against a zero-size inline-block baseline probe, and takes half the larger ink dimension as the radius. Both readings are taken from the resting layout: `screenSettleOffset()` subtracts the vertical translation of the home screen's own `screen-in` entrance animation (`translateY(8px)` → 0 over 0.44s), so a debug jump straight to a late time, or a late home mount, still lands the seal and the ember on the dot. If the elements are missing or not laid out, `fallbackAnchors()` uses the fixed masthead geometry (search at frame top + 100px, brand at frame top + 44px and 26px from the right edge, radius 3px).
- **Aperture origin and cover** — the origin glides from the app-frame centre (the collision point) to the search field over 3880–4020ms with smootherstep, while the portal is still zero until 3920ms. The cover radius is the farthest viewport corner from the search anchor divided by the weakest organic profile value (0.82) plus 0.05, so the opening fills the viewport only at the end of the beat on any aspect ratio and from any origin. `test-core.ts` reads the harmonic amplitudes from `apertureProfile` and asserts the shader's real minimum (0.832) stays above `HANDOFF.profileFloor`.
- **Brand seal** — a small organic seal (radius 0.0175 height units, ~15px at 844px tall) is cut out of the opening at the brand anchor from 3920ms, so the masthead period stays hidden behind a dark knot with a copper rim, an inner bleed and a soft halo. It fades in over 100ms, holds until 4420ms, then collapses into the dot over 180ms with a cubic ease-in while its rim flares (base 0.95, flare 0.65). The main aperture rim is masked inside the seal so the two perimeters never cross.
- **Copper ember** — the collision ember's last flight: it leaves the frame centre at 3890ms, follows a quadratic bow (control offset 0.26 of the chord, bending toward the frame axis) and lands on the brand anchor at 4590ms with smootherstep. Its radius shrinks from 0.0115 to the measured ink radius clamped to 0.0026–0.0065; a 46ms-lagged tail (energy 0.52, width = radius) traces the same curve. On landing it pulses 22% and settles over 70ms from white-gold copper to the brand's vermilion period, then fades out over 4650–4740ms. The ember is the last object to arrive and is drawn after the aperture, so it stays visible over both the dark stage and the revealed page; after it fades, only the main aperture rim finishes fading (by 4780ms).

## Session, routing, and fallbacks

- `sessionStorage['f3i:intro:v1'] = '1'` marks a completed intro for the session.
- The intro plays only on the home route (`#/`), and only once per session.
- `?intro=1` replays it; `?intro=0` skips it.
- Deep links always skip it.
- Path links such as `/verb/sein` are served as the app document and normalized by the inline bootstrap to their hash form `/#/verb/sein` before React starts, with or without a controlling service worker. Trailing slashes are trimmed and an explicit hash wins, so deep links skip the intro and open the right screen. Missing hashed assets return 404 rather than the app document.
- `prefers-reduced-motion: reduce` shows the static DOM lockup (mark, `K3.`, rule, tagline) for a short beat, then reveals the app. No WebGL is created.
- If WebGL2 is unavailable, the module fails to initialise, or the first shader fails to compile, the overlay is removed and a small diagnostic panel is shown in debug mode only. The app remains usable.

## Debug inspector

`?introDebug=1` enables the inspector (dev builds and the deployed site both honour it; it is inert without the query parameter). Debug mode opens paused on the first frame; pressing play runs through and finishes normally, like a user run. Seeking or scrubbing holds a frame for inspection. `introDebug` takes precedence over `intro=0`, matching the inline bootstrap.

- Timeline position, play/pause, scrub, and 14 quick-seek points: 0, 600, 900, 1150, 1480, 1800, 2400, 3000, 3340, 3440, 3560, 3600, 4300, 4800ms.
- Beat labels: Emergence (0), Leaps (900), Bird play (1500), Merge (3360), Collision (3600), Aperture (3860), Application (4800).
- Quality information: tier, DPR, frame time, draw calls, triangles.
- `&hud=0` hides the panel for clean captures; the debug API stays available.
- `window.__f3iIntro` exposes `seek(ms)`, `scrub(ms)`, `play()`, `pause()`, `stats()`, `snapshot()`, `bloom(scale)`, `trail(scale)`, and `debugMode(mode)`. `snapshot().handoff` reports the anchors, whether they were measured, and the current aperture, cover, seal, ember, tail and settle values.
- `debugMode(1)` returns the composite before the impact/aperture cosmetic passes, which is how the beauty-only frame was checked during development.

The inspector is gated behind the `debug` flag in `StartupExperience`; the extra scene methods are no-ops in a normal session.

## Performance and resilience

- One renderer, one composer, one `requestAnimationFrame`.
- Adaptive DPR: the renderer starts at `min(devicePixelRatio, 2)` and steps down on sustained slow frames; the quality tier lowers the DPR and trail resolution first, then disables optional particles.
- The canvas is `powerPreference: 'high-performance'`, `antialias: false` (the composite is already soft), and `alpha: true` so the aperture can reveal the DOM.
- `webglcontextlost` is prevented from destroying the page; the sequence stops and falls over to the application (or to the debug failure panel when the inspector is open). `webglcontextrestored` is treated as terminal rather than attempting a partial GPU re-upload, so the app is never left behind a dark stage.
- `visibilitychange` pauses the timeline and `pageshow` resumes it. A persisted `pagehide` stops the loop and resumes on `pageshow`; a non-persisted `pagehide` disposes the scene. `resize` and `orientationchange` update the render size, the aperture origin and the handoff anchors.
- `dispose()` cancels the frame, kills tweens, removes listeners, closes the audio context, disposes geometries, materials, textures, render targets and the renderer, and releases the WebGL context; the React effect removes the debug API.
- After a deploy, a new service worker updates an open tab once. If the intro is running, the reload waits for it to finish (a 12 s fallback covers a paused or hidden tab), marks the intro as seen, and drops `intro`/`introDebug`/`hud` from the URL, so an update never restarts or replays the cinematic.
- React StrictMode is supported: the live scene is adopted across the double mount rather than created twice.

## Visual QA

The K3 identity round was inspected in Chromium through the cloud preview on the dev server, using `?intro=1&introDebug=1&hud=0&v=N` with deterministic `window.__f3iIntro.seek(ms)` at 390×844:

- 390×844: 100, 640, 1150, 1800, 2400, 3000, 3440, 3560, 3610, 3900 and 4400ms. The three voices settle into the mark around the copper Tone (640ms), bloom into their staggered hops while the Tone and the hairline rule hold the centre (1150ms), chase each other around the Tone on the play loop (1800–3000ms), hover around it in a triangle (3440ms), turn to light with it on the dark stage (3560ms), collide (3610ms) and open onto the page with the new masthead (4400ms).
- 320×568 at 640 and 1150ms, and 1440×900 at 2400ms: the mark, the leaps and the play loop stay inside the frame. Two seeks to the same time on a paused scene produce identical frames (pixel diff 0).
- Reduced motion at 390×844: the static lockup (`BrandMark`, `K3.`, rule, tagline) shows for the short beat and is gone before 1.5s.
- A non-debug run at 390×844 (`?intro=1`): the skip control appears, the overlay is removed with no page errors, `#root` is unlocked and the home heading is `K3.` with the `.brand-mark` masthead present.
- Home at 320×568, 390×844 and 1440×900, Saved, a verb detail footer, the install sheet and the reduced-motion screen were captured: no horizontal overflow at 320px, the masthead lockup (mark + `K3.` + tri-band) fits at every size, and the mini mark renders inline in the detail footer and the install-sheet eyebrow. The README screenshots (`verbs`, `adverbs`, `prepositions`, `adverb-gern`) and the two install screenshots the manifest serves (`public/screenshots/verbs.png`, `public/screenshots/prepositions.png`) were recaptured from the K3 build.

What `scripts/test-core.ts` asserts for this cast: the three voices (`klang`, `kontext`, `kultur`) load in order with the ink / red / gold tones and sit evenly around the Tone at 120° (gaps 121.5° / 116.8° / 121.7°), the three are identical extruded solids, the Tone is a small extruded diamond at the mark centre, each body wears its own ink (four distinct values including the copper Tone), the three lobes are identical solids (equal areas ≈ 50,199 units² and equal vertex counts), the Tone's `tonReveal`, `tonMorph` and `tonDim` are timeline values (awake by 850ms, solid until the last 80ms, gone at impact), the old cut-dot accent is gone from the shader and the uniforms, the leap, flight and merge samplers keep their continuity, stagger, separation and attitude invariants, and the framing margins hold (worst 0.114 NDC on 390×844 and 320×568, 0.403 NDC on 1440×900). All handoff, camera and aperture checks from the earlier rounds still pass unchanged.

The handoff anchors are measured from the live DOM on every run (`measureDotInk()` reads the period of `K3.`, with `fallbackAnchors()` as the fixed fallback), so the new masthead lockup moves the brand anchor with it. The formula, clamp and tests are unchanged from the previous round.

What was **not** checked:

- Real Android Chrome or iOS Safari, 90/120Hz behaviour, thermal throttling, and hardware WebGL2 drivers. The cloud browser is desktop Chromium; the cinematic was reviewed through deterministic `seek()` frames and the sampler tests, not at 60fps on a device.
- The full beat sweep at 320×568 and 1440×900 this round; those two sizes were sampled at 640/1150ms and 2400ms and checked on the app screens and by the framing test.
- The error-boundary crash mark at runtime (the component is type-checked and linted; no crash was forced in the browser).
- Audibility of the impact sound on a real device; the Web Audio path is unchanged and the cloud environment has no usable audio output.
- WebGL context loss on hardware. The defensive path exists but was not forced on a physical device.
- A frame-by-frame pixel comparison against the previous release. The visual was reviewed from sampled frames, not diffed.
- The production URL at the time of writing this document; the build is verified on the local preview first and is published after these checks.

Those items should be verified on the target devices before treating the sequence as device-certified.

## Asset generation

```bash
npm run glyphs   # k3-mark.mjs -> mark.generated.ts (SVG) + glyphOutlines.generated.ts (3D)
npm run icons    # app icons, maskable, Apple, favicon, SVG from the same mark
npm run assets   # both
```

`npm run build` runs `assets` first, so a clean clone produces the generated mark data and icons before TypeScript and Vite run. `scripts/lib/k3-mark.mjs` is the single geometry source of the mark («Der Dreiklang»): one circle, three identical voices chasing clockwise around the copper Tone, with the equilateral triangle hidden in the 120° gaps. `scripts/make-glyphs.mjs` compiles it into the flat SVG paths (`src/features/brand/mark.generated.ts`) and the 3D outlines (`src/features/startup/glyphOutlines.generated.ts`); `scripts/make-icons.mjs` draws the icons from the same mark and the self-hosted Thmanyah Sans Bold wordmark (`scripts/lib/font-outlines.mjs`, Thmanyah Font License).

## Files you should not hand-edit

- `src/features/startup/glyphOutlines.generated.ts` — regenerate with `npm run glyphs`.
- `public/icons/*`, `public/favicon*` — regenerate with `npm run icons`.
