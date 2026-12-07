import { SIMPLEX_3D } from './common'

// The glyph material is the heart of the identity. One shader owns the whole
// material life-cycle: a dark tactile slab, a luminance wave that reveals it, an
// internal ignition that reaches the edges, a velocity-driven taper into a
// filament, and an emissive-only variant for the selective bloom and the
// temporal energy trails.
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

out vec3 vNormalObj;
out vec3 vNormalView;
out vec3 vViewDir;
out vec3 vLocal;
out float vAlongWord;
out float vMotion;

void main() {
  vec3 pos = position;
  // The slab thins into a card as it becomes light: no boxy extrusion at the
  // moment of transformation, only the silhouette and its leading edge.
  pos.z *= mix(1.0, 0.12, smoothstep(0.1, 0.95, uMorph));

  // Surface turbulence: almost invisible at rest, alive once the material heats
  // and increasingly pronounced while the geometry dissolves into a stream.
  float turbulence = snoise(vec3(pos.xy * uNoiseScale, uTime * 0.5 + uSeed * 3.1));
  float micro = (0.35 + 1.1 * uIgnite + 1.15 * uMorph);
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
  float flow = uStretch * (1.0 + uMorph * 1.9);
  float alongN = along / max(uAlongScale, 0.0001);
  float headness = smoothstep(-0.2, 0.45, alongN);
  float tailness = 1.0 - headness;
  viewPosition.xyz += uVelocityView * along * flow * mix(1.25, 0.5, headness);
  viewPosition.xyz -= across * flow * (0.4 + 1.1 * uMorph * tailness);
  float rear = 1.0 - smoothstep(-1.0, 0.0, alongN);
  viewPosition.xyz -= across * rear * uMorph * 1.3;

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


  float front = smoothstep(0.82, 0.995, vNormalObj.z);
  float back = 1.0 - smoothstep(-0.995, -0.82, vNormalObj.z);
  float bevel = clamp(1.0 - front - back, 0.0, 1.0);

  vec3 keyDir = normalize(vec3(-0.42, 0.74, 0.62));
  vec3 fillDir = normalize(vec3(0.78, -0.18, 0.34));
  float key = max(dot(normal, keyDir), 0.0);
  float fill = max(dot(normal, fillDir), 0.0);
  float hemi = 0.5 + 0.5 * normal.y;
  float fresnel = pow(1.0 - ndv, 3.2);

  // A dark mineral slab: charcoal on the face, nearly ink on the flanks.
  vec3 albedo = mix(uCharcoal * 2.8, uInk * 4.0 + uCharcoal * 1.0, front);
  float grain = snoise(vec3(vLocal.xy * 0.09, 0.0)) * 0.5 + 0.5;
  albedo *= 0.92 + 0.16 * grain;

  // A raking key light across the face: the slab is lit from one side instead of
  // reading as a flat sticker. The bevels carry the specular response.
  vec2 faceUv = vLocal.xy / max(uGlyphSize, vec2(1.0));
  float rake = clamp(0.5 - 0.52 * faceUv.x + 0.34 * faceUv.y, 0.0, 1.25);
  albedo *= 1.0 - 0.32 * bevel;
  vec3 color = albedo * (0.78 + 0.88 * rake) * (0.58 + 0.72 * hemi * (0.35 + 0.65 * key));
  float stage = clamp(uStage, 0.0, 1.0);
  float paper = 1.0 - stage;
  // On paper the letters are matte ink: no warm body tint, only a bevel that
  // catches the copper light.
  color += uEmber * fill * (0.02 + 0.10 * uIgnite) * (0.35 + 0.65 * front) * (1.0 - 0.75 * paper);
  color += uAmber * pow(1.0 - abs(normal.z), 1.7) * 0.04 * (1.0 - 0.35 * paper);
  // Printed ink, not chocolate: pull the lit body toward the app's ink while
  // keeping the bevel warm enough to stay dimensional on paper.
  color = mix(color, uInk * 1.6, paper * (0.82 * front + 0.25 * bevel));
  color *= 1.0 - back * 0.45;

  // Specular, concentrated on the bevels so the edges read as machined metal.
  vec3 halfDir = normalize(keyDir + view);
  float spec = pow(max(dot(normal, halfDir), 0.0), 110.0);
  color += uIvory * spec * (0.002 + 0.09 * bevel);

  // Restrained ivory rim; it is what separates the object from the darkness.
  color += uIvory * fresnel * (0.06 + 0.10 * front) * (0.3 + 0.7 * uReveal);

  // The luminance wave that reveals each glyph, travelling with the wordmark.
  float wavePos = -0.12 + uReveal * 1.28;
  float wave = exp(-pow((vAlongWord - wavePos) * 7.0, 2.0));
  color += uIvory * wave * (0.16 + 0.13 * front) * (1.0 - 0.65 * uIgnite);

  // Focus resolves as the object emerges; the reveal is never a flat fade.
  color *= uReveal * (0.68 + 0.32 * smoothstep(0.0, 1.0, uReveal));

  // ---- ignition ------------------------------------------------------------
  float heat = smoothstep(0.0, 1.0, uIgnite);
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
  // The body stays dark and mineral; energy rises through it toward the core
  // and gathers into a thin, hot perimeter.
  vec3 emissive = heatColor * heat * (0.055 + 0.14 * core + 0.07 * heatField);
  emissive *= 0.7 + 0.3 * frontFace;
  emissive += uAmber * pow(ndvEdge, 1.45) * heat * 0.26;
  emissive += uHot * pow(ndvEdge, 2.6) * heat * 0.06;
  emissive += uHot * pow(core, 4.4) * frontFace * heat * 0.12;
  emissive += uAmberBright * vein * heat * 0.035;
  emissive *= 0.95 + 0.05 * sin(uTime * 2.1 + uSeed * 5.0);

  // ---- velocity morph ------------------------------------------------------
  float m = smoothstep(0.15, 1.0, uMorph);
  float filament = 0.55 + 0.45 * sin(vAlongWord * 46.0 + vLocal.x * 0.02 + uTime * 6.0);
  float head = smoothstep(-0.35, 0.92, vMotion);

  vec3 stream = mix(uEmber, uVermilion, 0.45 + 0.4 * head);
  stream = mix(stream, uHot, pow(head, 3.0) * 0.35);
  vec3 streamEmissive = stream * (0.16 + 0.3 * pow(head, 2.0)) * (0.62 + 0.55 * filament);
  streamEmissive += uHot * pow(head, 6.0) * frontFace * 0.4;

  float heatEnergy = mix(0.12, 1.0, stage);
  // The stream is the event, so it keeps its full energy even while the world
  // is still paper; only the body heat is muted there.
  vec3 glow = emissive * 0.9 * heatEnergy + streamEmissive * m * 2.4;
  vec3 colorLit =
    mix(color, emissive, 0.42 * heat * heatEnergy) + streamEmissive * m;

  #ifdef GLOW_PASS
    float glowAmount =
      heat * (0.18 + 0.5 * ndvEdge + 0.24 * frontFace) +
      m * (0.35 + 0.5 * head);
    outColor = vec4(glow * glowAmount * uGlowGain * uReveal * uDim, 1.0);
  #else
    colorLit += emissive * 0.3;
    colorLit *= uDim;
    outColor = vec4(max(colorLit, vec3(0.0)), 1.0);
  #endif
}
`
