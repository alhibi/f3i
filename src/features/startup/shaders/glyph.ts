import { SIMPLEX_3D } from './common'

// The glyph material is the heart of the identity. One shader owns the whole
// material life-cycle: crisp printed ink on warm paper (with a copper bevel and
// the copper cut dot of the i), a quiet glint that travels with each arrival, an
// ignition that keeps the body ink, a velocity-driven dissolve into a filament,
// and an emissive-only variant for the selective bloom and temporal trails.
//
// The morph is done in view space along the glyph's instantaneous velocity, so
// the geometry itself elongates along the actual trajectory — not along an
// arbitrary local axis.

export const GLYPH_VERTEX = /* glsl */ `
${SIMPLEX_3D}

uniform float uTime;
uniform float uSeed;
uniform float uReveal;
uniform float uIgnite;
uniform float uMorph;
uniform float uNoiseScale;
uniform vec3 uVelocityView;
uniform float uStretch;
uniform vec2 uSquash;
uniform float uAlongScale;
uniform float uWordMinX;
uniform float uWordWidth;
uniform vec2 uGlyphCenter;
uniform vec2 uGlyphSize;
uniform vec2 uAccentCenter;
uniform vec2 uAccentSize;
uniform float uDotLift;

out vec3 vNormalObj;
out vec3 vNormalView;
out vec3 vViewDir;
out vec3 vLocal;
out float vAlongWord;
out float vMotion;

void main() {
  vec3 pos = position;

  // The cut dot of the i floats a beat behind its stem. The mask is a clean
  // horizontal split in the gap between the stem and the dot, so it follows
  // the real outline instead of a painted-on region.
  if (uAccentSize.x > 0.0) {
    float inDot = smoothstep(0.42, 0.5, position.y / max(uGlyphSize.y, 0.0001));
    pos.y += inDot * uDotLift * uGlyphSize.y;
  }

  // The slab thins as it becomes light, keeping enough depth that the letter
  // still reads as a solid piece turning into a stream, not as a torn sheet.
  pos.z *= mix(1.0, 0.32, smoothstep(0.1, 0.95, uMorph));

  // Surface turbulence stays almost silent on paper — edges must read as
  // printed ink — and wakes up only while the geometry dissolves into a stream.
  float turbulence = snoise(vec3(pos.xy * uNoiseScale, uTime * 0.5 + uSeed * 3.1));
  float micro = 0.06 + 0.5 * smoothstep(0.1, 0.95, uMorph);
  pos += normal * turbulence * micro;

  // Toy physics: a squashed letter keeps its silhouette but gains weight.
  pos.xy *= uSquash;

  vec4 viewPosition = modelViewMatrix * vec4(pos, 1.0);
  vec3 center = (modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  vec3 relative = viewPosition.xyz - center;
  float along = dot(relative, uVelocityView);
  vec3 across = relative - uVelocityView * along;

  // Stretch along the real velocity, compress across it, taper the tail. The
  // leading edge keeps the letter's shape; the trailing edge becomes the stream.
  float flow = uStretch * (1.0 + uMorph * 1.3);
  float alongN = along / max(uAlongScale, 0.0001);
  float headness = smoothstep(-0.2, 0.45, alongN);
  float tailness = 1.0 - headness;
  viewPosition.xyz += uVelocityView * along * flow * mix(1.2, 0.55, headness);
  viewPosition.xyz -= across * flow * (0.35 + 0.65 * uMorph * tailness);
  float rear = 1.0 - smoothstep(-1.0, 0.0, alongN);
  viewPosition.xyz -= across * rear * uMorph * 0.65;

  gl_Position = projectionMatrix * viewPosition;

  vNormalObj = normalize(normal);
  vNormalView = normalize(normalMatrix * normal);
  vViewDir = normalize(-viewPosition.xyz);
  vLocal = position;
  // position is glyph-local now; add the glyph centre to recover the wordmark axis.
  vAlongWord = clamp(((position.x + uGlyphCenter.x) - uWordMinX) / max(uWordWidth, 0.0001), 0.0, 1.0);
  vMotion = clamp(along / max(uAlongScale, 0.0001), -1.0, 1.0);
}
`

export const GLYPH_FRAGMENT = /* glsl */ `
${SIMPLEX_3D}

uniform float uTime;
uniform float uSeed;
uniform float uReveal;
uniform float uIgnite;
uniform float uMorph;
uniform float uDim;
uniform vec2 uGlyphCenter;
uniform vec2 uGlyphSize;
uniform vec2 uAccentCenter;
uniform vec2 uAccentSize;
uniform vec3 uInk;
uniform vec3 uCharcoal;
uniform vec3 uIvory;
uniform vec3 uAmber;
uniform vec3 uAmberBright;
uniform vec3 uEmber;
uniform vec3 uVermilion;
uniform vec3 uHot;
uniform float uGlowGain;
uniform float uStage;

in vec3 vNormalObj;
in vec3 vNormalView;
in vec3 vViewDir;
in vec3 vLocal;
in float vAlongWord;
in float vMotion;

layout(location = 0) out highp vec4 outColor;

void main() {
  vec3 normal = normalize(vNormalView);
  vec3 view = normalize(vViewDir);
  float ndv = clamp(dot(normal, view), 0.0, 1.0);
  float stage = clamp(uStage, 0.0, 1.0);
  float paper = 1.0 - stage;

  float front = smoothstep(0.82, 0.995, vNormalObj.z);
  float back = 1.0 - smoothstep(-0.995, -0.82, vNormalObj.z);
  float bevel = clamp(1.0 - front - back, 0.0, 1.0);

  vec3 keyDir = normalize(vec3(-0.42, 0.74, 0.62));
  vec3 fillDir = normalize(vec3(0.78, -0.18, 0.34));
  float key = max(dot(normal, keyDir), 0.0);
  float fill = max(dot(normal, fillDir), 0.0);
  float hemi = 0.5 + 0.5 * normal.y;
  float fresnel = pow(1.0 - ndv, 3.2);

  vec2 faceUv = vLocal.xy / max(uGlyphSize, vec2(1.0));
  float rake = clamp(0.5 - 0.52 * faceUv.x + 0.34 * faceUv.y, 0.0, 1.25);
  float grain = snoise(vec3(vLocal.xy * 0.085, 0.0)) * 0.5 + 0.5;

  // ---- printed ink on paper ------------------------------------------------
  // Matte, near-black ink under a soft raking light. The face stays ink; the
  // bevels carry the copper, so the letters read as solid type, not clay.
  vec3 inkColor = mix(uInk * 1.04, uInk * 1.42, 0.18 + 0.34 * rake + 0.1 * grain);
  inkColor *= 0.92 + 0.2 * (0.35 + 0.65 * key) * (0.7 + 0.3 * hemi);
  inkColor += mix(uAmber, uAmberBright, 0.35) * bevel * (0.24 + 0.12 * rake);

  // ---- dark mineral slab ----------------------------------------------------
  vec3 albedo = mix(uCharcoal * 2.8, uInk * 4.0 + uCharcoal * 1.0, front);
  albedo *= 0.92 + 0.16 * grain;
  albedo *= 1.0 - 0.32 * bevel;
  vec3 mineral = albedo * (0.78 + 0.88 * rake) * (0.58 + 0.72 * hemi * (0.35 + 0.65 * key));
  mineral += uEmber * fill * 0.1 * (0.35 + 0.65 * front);
  mineral += uAmber * pow(1.0 - abs(normal.z), 1.7) * 0.04;
  mineral *= 1.0 - back * 0.45;

  vec3 color = mix(inkColor, mineral, stage);

  // Specular, concentrated on the bevels so the edges read as machined metal.
  vec3 halfDir = normalize(keyDir + view);
  float spec = pow(max(dot(normal, halfDir), 0.0), 110.0);
  color += uIvory * spec * (0.002 + 0.085 * bevel) * mix(0.55, 1.0, stage);

  // Restrained ivory rim; it separates the body from the dark without
  // lightening the printed face.
  color += uIvory * fresnel * (0.035 + 0.08 * front) * (0.35 + 0.65 * uReveal) * mix(0.3, 1.0, stage);

  // ---- reveal glint ---------------------------------------------------------
  // A quiet luminance wave travels across the wordmark as the letters arrive.
  // It brightens the surface and the bevel; it never fades a letter in grey.
  float wavePos = -0.12 + uReveal * 1.28;
  float wave = exp(-pow((vAlongWord - wavePos) * 10.0, 2.0));
  float waveFade = smoothstep(0.06, 0.18, uReveal) * (1.0 - smoothstep(0.78, 0.92, uReveal));
  vec3 glintColor = mix(uAmber, uIvory, 0.2 + 0.45 * stage);
  // The glint grazes the bevels and the raked top-left of the face; the flat
  // ink face stays ink so a letter never passes through grey on its way in.
  color += glintColor * wave * waveFade * (0.02 * front + 0.15 * bevel + 0.045 * smoothstep(0.35, 0.95, rake));

  // ---- the cut dot of the i -------------------------------------------------
  float accent = 0.0;
  if (uAccentSize.x > 0.0) {
    vec2 ad = (vLocal.xy - uAccentCenter) / max(uAccentSize, vec2(1.0));
    accent = 1.0 - smoothstep(0.86, 1.06, abs(ad.x) + abs(ad.y));
  }
  vec3 copper = mix(uAmber, uAmberBright, 0.28 + 0.5 * rake + 0.25 * fresnel);
  copper *= 0.82 + 0.18 * (0.6 + 0.4 * key);
  float m = smoothstep(0.15, 1.0, uMorph);
  // The copper dot is the first part to give itself to the light: by mid-morph
  // its copper has already turned into the same ember stream as the body.
  color = mix(
    color,
    copper,
    accent * mix(0.92, 1.0, stage) * (1.0 - smoothstep(0.02, 0.62, m)),
  );

  // ---- ignition -------------------------------------------------------------
  float heat = smoothstep(0.0, 1.0, uIgnite);
  float heatEnergy = smoothstep(0.0, 1.0, stage);
  // Heat travels as one slow field. The hue stays in the ember family; only its
  // intensity moves, so the face never becomes a camouflage pattern.
  float interiorNoise =
    snoise(vec3(vLocal.xy * 0.0045, uTime * 0.24 + uSeed * 2.3)) * 0.8 +
    snoise(vec3(vLocal.xy * 0.013, uTime * 0.55 - uSeed * 1.7)) * 0.2;
  float heatField = smoothstep(-0.8, 0.8, interiorNoise);
  float vein = pow(max(0.0, 1.0 - abs(interiorNoise)), 22.0);
  vec2 local = vLocal.xy / max(uGlyphSize, vec2(1.0));
  float core = exp(-length(local) * 2.0);
  float ndvEdge = pow(1.0 - ndv, 3.6);
  float frontFace = smoothstep(0.6, 1.0, ndv) * front;

  vec3 heatColor = mix(uAmber, uVermilion, 0.16 + 0.24 * heatField);
  heatColor = mix(heatColor, uAmberBright, 0.16 * core);
  vec3 emissive = heatColor * heat * (0.03 + 0.1 * core + 0.045 * heatField);
  emissive *= 0.7 + 0.3 * frontFace;
  emissive += (uAmber * 0.9 + uAmberBright * 0.35) * pow(ndvEdge, 1.45) * heat * 0.22;
  emissive += uHot * pow(ndvEdge, 2.6) * heat * 0.05;
  emissive += uHot * pow(core, 4.4) * frontFace * heat * 0.08;
  emissive += uAmberBright * vein * heat * 0.03;
  emissive *= 0.95 + 0.05 * sin(uTime * 2.1 + uSeed * 5.0);
  emissive *= heatEnergy;
  // The copper dot warms first; on paper it is the only ember that glows.
  emissive += (uAmber * 0.9 + uHot * 0.2) * accent * heat * mix(0.22, 0.55, heatEnergy);

  // ---- velocity morph --------------------------------------------------------
  float filament = 0.55 + 0.45 * sin(vAlongWord * 46.0 + vLocal.x * 0.02 + uTime * 6.0);
  float head = smoothstep(-0.35, 0.92, vMotion);

  // The last beat of the gather turns the ink itself into warm light: the body
  // recedes while the stream brightens, so no dark shard survives the collision.
  vec3 stream = mix(uEmber, uVermilion, 0.35 + 0.4 * head);
  stream = mix(stream, uHot, pow(head, 2.5) * 0.55);
  vec3 streamEmissive = stream * (0.26 + 0.5 * pow(head, 2.0)) * (0.62 + 0.55 * filament);
  streamEmissive += uHot * pow(head, 6.0) * frontFace * 0.45;

  vec3 glow = emissive * 0.9 + streamEmissive * m * 2.1;
  float bodyFade = 1.0 - 0.74 * m;
  vec3 colorLit =
    mix(color, emissive, 0.38 * heat * heatEnergy) * bodyFade +
    streamEmissive * m * 1.5 +
    uHot * m * (0.04 + 0.08 * head + 0.06 * frontFace);
  // On paper the warm energy only grazes the rim and the dot; the body stays ink.
  colorLit += (uAmber * 0.55 + uAmberBright * 0.45) * pow(ndvEdge, 2.2) * heat * paper * 0.12;
  colorLit += copper * accent * heat * paper * 0.18;

  #ifdef GLOW_PASS
    float glowAmount =
      heat * (0.1 + 0.42 * ndvEdge + 0.18 * frontFace) * heatEnergy +
      accent * heat * mix(0.18, 0.5, heatEnergy) +
      m * (0.35 + 0.5 * head);
    outColor = vec4(glow * glowAmount * uGlowGain * uReveal * uDim, 1.0);
  #else
    colorLit += emissive * 0.25;
    colorLit *= uDim;
    outColor = vec4(max(colorLit, vec3(0.0)), 1.0);
  #endif
}
`
