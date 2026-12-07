import { HASH, SIMPLEX_3D, TONE_MAPPING } from './common'

// The final compositing stage. It owns:
//   · heat refraction around the ignited glyphs and the impact shockwave,
//   · selective bloom (emissive-only render) + temporal energy trails,
//   · a resolving focus during the emergence,
//   · ACES tone mapping and the colour grade,
//   · the organic signed-density aperture, including the alpha that reveals the
//     real React document underneath the canvas.
//
// Everything outside the aperture is opaque; everything inside is genuinely
// transparent. The aperture is not a mask image — it is evaluated per pixel.

export const COMPOSITE_VERTEX = /* glsl */ `
out vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`

export const COMPOSITE_FRAGMENT = /* glsl */ `
${SIMPLEX_3D}
${HASH}
${TONE_MAPPING}

uniform sampler2D tBeauty;
uniform sampler2D tBloom;
uniform sampler2D tTrail;

uniform vec2 uResolution;
uniform float uTime;
uniform float uExposure;
uniform float uBloomStrength;
uniform float uTrailStrength;
uniform float uSoftFocus;
uniform float uStage;
uniform float uDebugMode;
uniform float uFlash;

uniform vec4 uHeat[3];    // xy = screen uv, z = energy, w = radius (height units)
uniform vec4 uImpact;     // xy = screen uv, z = age 0..1, w = energy
uniform vec4 uPortal;     // xy = screen uv, z = radius (height units), w = rim intensity
uniform float uPortalTime;

uniform vec3 uInk;
uniform vec3 uIvory;
uniform vec3 uAmber;
uniform vec3 uEmber;
uniform vec3 uVermilion;
uniform vec3 uHot;

in vec2 vUv;
layout(location = 0) out highp vec4 outColor;

vec3 sampleBeauty(vec2 uv) {
  return texture(tBeauty, clamp(uv, vec2(0.001), vec2(0.999))).rgb;
}

float apertureProfile(float theta, float time, vec2 p) {
  float profile = 1.0;
  // Low-frequency angular harmonics: three lobes of unequal weight avoid every
  // circle, star and blob cliché while staying smooth and continuous.
  profile += 0.09 * sin(3.0 * theta + 0.72 + time * 0.42);
  profile += 0.052 * sin(5.0 * theta - 1.31 - time * 0.63);
  profile += 0.027 * sin(8.0 * theta + 2.14 + time * 0.88);
  profile += 0.014 * sin(13.0 * theta - 0.86 - time * 1.21);

  // Slow domain distortion: the boundary keeps evolving as it opens.
  profile += 0.055 * snoise(vec3(cos(theta) * 1.25, sin(theta) * 1.25, time * 0.32 + 9.0));
  profile += 0.016 * snoise(vec3(cos(theta) * 4.0, sin(theta) * 4.0, time * 0.7 + 2.0));
  profile += 0.012 * snoise(vec3(p * 7.0, time * 0.9));

  return max(0.08, profile);
}

void main() {
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 uv = vUv;

  // ---- thermal refraction around the glyphs -------------------------------
  for (int i = 0; i < 3; i++) {
    vec2 delta = (uv - uHeat[i].xy) * vec2(aspect, 1.0);
    float radius = max(uHeat[i].w, 0.02);
    float mask = exp(-pow(length(delta) / radius, 2.0)) * uHeat[i].z;
    float shimmer =
      snoise(vec3(uv * 13.0, uTime * 1.7)) *
      snoise(vec3(uv * 31.0, uTime * 3.1 + 4.0));
    uv += shimmer * 0.0055 * mask;
  }

  // ---- impact wavefront ---------------------------------------------------
  vec2 radial = (uv - uImpact.xy) * vec2(aspect, 1.0);
  float distanceToImpact = length(radial);
  float age = uImpact.z;
  float waveProfile = apertureProfile(atan(radial.y, radial.x + 0.0001), uPortalTime, radial);
  float waveRadius = (0.025 + pow(age, 0.56) * 1.02) * mix(1.0, waveProfile, 0.55);
  float waveWidth = 0.005 + age * 0.012;
  float ring = exp(-pow((distanceToImpact - waveRadius) / waveWidth, 2.0)) * uImpact.w;
  // A blast front is directional; a full ring reads as a border in portrait.
  ring *= 0.22 + 0.78 * smoothstep(-0.15, 0.85, radial.y);

  vec2 outward = normalize(radial + vec2(1e-5));
  uv -= outward * ring * 0.014;

  // ---- scene --------------------------------------------------------------
  vec3 color = sampleBeauty(uv);

  // Development-only isolation of the beauty pass (uDebugMode=1).
  if (uDebugMode > 0.5) {
    outColor = vec4(pow(clamp(color * 0.55, 0.0, 1.0), vec3(0.4545)), 1.0);
    return;
  }

  // Resolving focus: restrained for the first second and a half only.
  if (uSoftFocus > 0.003) {
    vec2 texel = (1.0 / uResolution) * (0.6 + uSoftFocus * 3.6);
    vec3 blur = color * 0.4;
    blur += sampleBeauty(uv + vec2(texel.x, texel.y)) * 0.15;
    blur += sampleBeauty(uv - vec2(texel.x, texel.y)) * 0.15;
    blur += sampleBeauty(uv + vec2(texel.x, -texel.y)) * 0.15;
    blur += sampleBeauty(uv - vec2(texel.x, -texel.y)) * 0.15;
    color = mix(color, blur, 0.9);
  }

  // The wavefront is a distortion, not a drawn ring: no border graphic.
  color += mix(uVermilion, uHot, 0.4) * exp(-distanceToImpact * 14.0) * uFlash * 0.18;

  // ---- selective bloom + temporal energy trails ---------------------------
  color += texture(tBloom, clamp(uv, vec2(0.001), vec2(0.999))).rgb * uBloomStrength;
  color += texture(tTrail, vUv).rgb * uTrailStrength * vec3(1.04, 0.9, 0.76);

  // ---- grade --------------------------------------------------------------
  // Paper is a printed surface, not film: keep it luminous and ivory instead
  // of crushing it through the cinematic ACES curve. The dark stage keeps the
  // original grade untouched, and the two blend as the stage dims.
  vec3 filmic = linearToSRGB(acesFilmic(color * uExposure));
  vec3 printed = linearToSRGB(clamp(color, 0.0, 1.0));
  color = mix(printed, filmic, smoothstep(0.0, 1.0, uStage));
  color = mix(color, color * vec3(1.035, 0.985, 0.94), mix(0.2, 0.55, uStage));

  float vignette = 1.0 - smoothstep(0.34, 1.3, length((vUv - 0.5) * vec2(aspect, 1.0)));
  color *= mix(0.975 + 0.025 * vignette, 0.84 + 0.16 * vignette, uStage);

  // ---- organic aperture ---------------------------------------------------
  vec2 centered = (vUv - uPortal.xy) * vec2(aspect, 1.0);
  float theta = atan(centered.y, centered.x);
  float profile = apertureProfile(theta, uPortalTime, centered);
  float radius = max(uPortal.z, 0.0001) * profile;
  float signedDistance = radius - length(centered);

  float aa = max(fwidth(signedDistance) * 1.1, 1.0 / uResolution.y);
  float inside = smoothstep(-aa, aa, signedDistance);
  // Before the collision the aperture does not exist: the composite is opaque.
  float alpha = mix(1.0, 1.0 - inside, step(0.0005, uPortal.z));

  float rimWidth = mix(0.003, 0.0065, smoothstep(0.02, 0.36, uPortal.z));
  float rim = exp(-pow(signedDistance / rimWidth, 2.0)) * uPortal.w;
  float innerFringe =
    smoothstep(0.0, rimWidth, signedDistance) *
    exp(-max(signedDistance, 0.0) / (rimWidth * 3.2)) *
    uPortal.w;
  float outerAtmosphere =
    exp(-max(-signedDistance, 0.0) / 0.13) * uPortal.w;

  // The perimeter is the last emissive structure of the sequence: a white-hot
  // line, a vermilion fringe inside it, and a very quiet ember atmosphere out.
  vec3 rimColour =
    linearToSRGB(mix(uEmber, uHot, smoothstep(-rimWidth, rimWidth * 0.35, signedDistance)));
  color += rimColour * (rim * 1.55 + innerFringe * 0.42);
  color += uEmber * outerAtmosphere * 0.06;

  alpha = max(alpha, max(rim * 0.94, innerFringe * 0.72));
  alpha = mix(1.0, alpha, step(0.0005, uPortal.z));

  // A resolution-independent dither: no animated screen noise, no banding.
  color += (hash21(gl_FragCoord.xy) - 0.5) / 255.0;

  outColor = vec4(clamp(color, 0.0, 1.0), clamp(alpha, 0.0, 1.0));
}
`
