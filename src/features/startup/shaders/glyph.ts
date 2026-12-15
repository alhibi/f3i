import { SIMPLEX_3D } from './common'

// The glyph material is the heart of the identity. One shader owns the whole
// material life-cycle: crisp printed ink on warm paper (with a copper chamfer
// and copper extrusion walls), a quiet glint that travels with each arrival, an
// ignition that keeps the body ink, a velocity-driven dissolve into a filament,
// and an emissive-only variant for the selective bloom and temporal trails.
//
// The studio light rig is fixed in VIEW space, so the lighting never drifts
// with the world: rotation alone sweeps the key highlight, the rim light and
// the studio reflections over the copper edge. That is what makes the letters
// read as solid three-dimensional objects when they bank and pitch.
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

  // Surface masks from the rest-pose normal: printed face, back face, rounded
  // chamfer and the straight extrusion walls. Only the face carries ink; the
  // walls are the metal edge that proves the letters are solid objects.
  float front = smoothstep(0.82, 0.995, vNormalObj.z);
  float back = 1.0 - smoothstep(-0.995, -0.82, vNormalObj.z);
  float edgeMask = clamp(1.0 - front - back, 0.0, 1.0);
  float wall = 1.0 - smoothstep(0.18, 0.6, abs(vNormalObj.z));
  float chamfer = clamp(edgeMask - wall, 0.0, 1.0);

  // ---- studio light rig, fixed in view space --------------------------------
  // Key: warm ivory from upper-left front. Fill: soft bounce from lower right.
  // Rim: warm back light from upper right. Under: paper bounce from below.
  // The rig never moves; rotation alone sweeps every highlight over the form.
  vec3 keyDir = normalize(vec3(-0.46, 0.68, 0.57));
  vec3 fillDir = normalize(vec3(0.74, -0.24, 0.63));
  vec3 rimDir = normalize(vec3(0.42, 0.38, -0.82));
  vec3 underDir = normalize(vec3(-0.08, -1.0, 0.22));

  float keyRaw = dot(normal, keyDir);
  float keyLit = max(keyRaw, 0.0);
  float keyWrap = clamp(keyRaw * 0.5 + 0.5, 0.0, 1.0);
  float fillLit = max(dot(normal, fillDir), 0.0);
  float rimLit = max(dot(normal, rimDir), 0.0);
  float underLit = max(dot(normal, underDir), 0.0);
  float hemi = 0.5 + 0.5 * normal.y;
  float fresnel = pow(1.0 - ndv, 3.2);

  // Soft studio reflections for the copper: three broad strips of light. They
  // only appear on metal, so the ink face never turns glossy.
  vec3 refl = reflect(-view, normal);
  float stripA = pow(max(dot(refl, normalize(vec3(-0.52, 0.7, 0.48))), 0.0), 6.0);
  float stripB = pow(max(dot(refl, normalize(vec3(0.62, -0.3, 0.72))), 0.0), 10.0);
  float stripC = pow(max(dot(refl, normalize(vec3(0.25, 0.9, -0.3))), 0.0), 4.0);
  float strip = stripA * 0.9 + stripB * 0.35 + stripC * 0.55;

  vec2 faceUv = vLocal.xy / max(uGlyphSize, vec2(1.0));
  float rake = clamp(0.5 - 0.52 * faceUv.x + 0.34 * faceUv.y, 0.0, 1.25);
  float grain = snoise(vec3(vLocal.xy * 0.085, 0.0)) * 0.5 + 0.5;

  // ---- printed ink on paper --------------------------------------------------
  // Matte ink under a wrapped key with a little fill and bounce. The face
  // darkens and brightens as the letter turns, without ever reading as gloss.
  vec3 inkBase = mix(uInk * 1.04, uInk * 1.5, 0.14 + 0.34 * rake + 0.1 * grain);
  float inkLight = 0.62 + 0.5 * keyWrap * (0.6 + 0.4 * hemi) + 0.16 * fillLit + 0.08 * underLit;
  vec3 inkColor = inkBase * inkLight;

  // ---- dark mineral slab ------------------------------------------------------
  vec3 albedo = mix(uCharcoal * 2.8, uInk * 4.0 + uCharcoal * 1.0, front);
  albedo *= 0.92 + 0.16 * grain;
  vec3 mineral = albedo * (0.58 + 0.9 * rake) * (0.46 + 0.82 * keyLit + 0.38 * hemi);
  mineral += uEmber * fillLit * 0.1 * (0.35 + 0.65 * front);
  mineral *= 1.0 - back * 0.45;

  // ---- copper edge: chamfer and extrusion walls -------------------------------
  vec3 copperBase = mix(uAmber, uAmberBright, 0.24 + 0.36 * rake + 0.2 * fresnel);
  vec3 copperLit = copperBase * (0.22 + 0.95 * keyLit + 0.26 * fillLit + 1.05 * rimLit + 0.24 * underLit);
  copperLit += uIvory * strip * (0.35 + 0.65 * edgeMask);
  vec3 edgeColor = copperLit * (0.86 + 0.14 * chamfer);

  vec3 color = mix(inkColor, mineral, stage);
  // The edge mask turns walls and chamfers copper on both stages; on the dark
  // stage the copper is kept a touch deeper so the light core stays hot.
  color = mix(color, edgeColor * mix(1.0, 0.9, stage), edgeMask * 0.94);

  // ---- specular: tight glints live on metal, never on the ink face ------------
  vec3 halfDir = normalize(keyDir + view);
  float nDotH = max(dot(normal, halfDir), 0.0);
  float specTight = pow(nDotH, 140.0);
  float specBroad = pow(nDotH, 28.0);
  color += uIvory * specTight * (0.015 * front + 0.55 * wall + 0.2 * chamfer) * mix(0.55, 1.0, stage);
  color += mix(uAmberBright, uIvory, 0.45) * specBroad * edgeMask * 0.22 * mix(0.6, 1.0, stage);

  // Restrained ivory rim: separates the form from the paper and the dark.
  color += uIvory * fresnel * (0.03 + 0.06 * front + 0.14 * edgeMask) * (0.35 + 0.65 * uReveal) * mix(0.32, 1.0, stage);
  color += uAmberBright * rimLit * 0.1 * edgeMask * (0.3 + 0.7 * stage);

  // ---- reveal glint ---------------------------------------------------------
  // A quiet luminance wave travels across the wordmark as the letters arrive.
  // It brightens the surface and the bevel; it never fades a letter in grey.
  float wavePos = -0.12 + uReveal * 1.28;
  float wave = exp(-pow((vAlongWord - wavePos) * 10.0, 2.0));
  float waveFade = smoothstep(0.06, 0.18, uReveal) * (1.0 - smoothstep(0.78, 0.92, uReveal));
  vec3 glintColor = mix(uAmber, uIvory, 0.2 + 0.45 * stage);
  // The glint grazes the bevels and the raked top-left of the face; the flat
  // ink face stays ink so a letter never passes through grey on its way in.
  color += glintColor * wave * waveFade * (0.016 * front + 0.18 * edgeMask + 0.045 * smoothstep(0.35, 0.95, rake));

  // ---- the cut dot of the i -------------------------------------------------
  float accent = 0.0;
  if (uAccentSize.x > 0.0) {
    vec2 ad = (vLocal.xy - uAccentCenter) / max(uAccentSize, vec2(1.0));
    accent = 1.0 - smoothstep(0.86, 1.06, abs(ad.x) + abs(ad.y));
  }
  vec3 copper = copperBase * (0.3 + 0.95 * keyLit + 0.28 * fillLit + 0.85 * rimLit + 0.22 * underLit);
  copper += uIvory * strip * 1.15;
  copper += mix(uAmberBright, uIvory, 0.35) * specTight * 0.8;
  copper += uIvory * 0.05 * (0.5 + 0.5 * rake);
  float m = smoothstep(0.15, 1.0, uMorph);
  // The copper dot is the first part to give itself to the light: by mid-morph
  // its copper has already turned into the same ember stream as the body.
  color = mix(
    color,
    copper,
    accent * mix(0.92, 1.0, stage) * (1.0 - smoothstep(0.02, 0.62, m))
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
