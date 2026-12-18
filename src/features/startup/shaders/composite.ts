import { HASH, SIMPLEX_3D, TONE_MAPPING } from './common'

// The final compositing stage. It owns:
//   · heat refraction around the ignited glyphs and the impact shockwave,
//   · selective bloom (emissive-only render) + temporal energy trails,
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
uniform float uStage;
uniform float uDebugMode;
uniform float uFlash;

uniform vec4 uHeat[3];    // xy = screen uv, z = energy, w = radius (height units)
uniform vec4 uImpact;     // xy = screen uv, z = age 0..1, w = energy
uniform vec4 uPortal;     // xy = screen uv, z = radius (height units), w = rim intensity
uniform float uPortalTime;
uniform vec4 uSeal;       // xy = masthead period uv, z = radius (height units), w = rim intensity
uniform vec4 uEmberDot;   // xy = current uv, z = core radius (height units), w = energy
uniform vec4 uEmberTail;  // xy = lagged uv, z = tail width (height units), w = tail energy
uniform float uEmberSettle; // 0 = white-gold copper, 1 = the brand's vermilion period

uniform vec3 uInk;
uniform vec3 uIvory;
uniform vec3 uAmber;
uniform vec3 uAmberBright;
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
  profile += 0.06 * sin(3.0 * theta + 0.72 + time * 0.42);
  profile += 0.032 * sin(5.0 * theta - 1.31 - time * 0.63);
  profile += 0.016 * sin(8.0 * theta + 2.14 + time * 0.88);
  profile += 0.007 * sin(13.0 * theta - 0.86 - time * 1.21);

  // Slow domain distortion: the boundary keeps evolving as it opens, but the
  // outline stays taut instead of turning into a torn edge.
  profile += 0.035 * snoise(vec3(cos(theta) * 1.25, sin(theta) * 1.25, time * 0.32 + 9.0));
  profile += 0.01 * snoise(vec3(cos(theta) * 4.0, sin(theta) * 4.0, time * 0.7 + 2.0));
  profile += 0.008 * snoise(vec3(p * 7.0, time * 0.9));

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
  float waveRadius = (0.025 + pow(age, 0.56) * 0.95) * mix(1.0, waveProfile, 0.45);
  float waveWidth = 0.005 + age * 0.01;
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

  // The wavefront is a distortion, not a drawn ring: no border graphic.
  color += mix(uVermilion, uHot, 0.4) * exp(-distanceToImpact * 14.0) * uFlash * 0.14;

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

  // ---- organic aperture, with the masthead period held back ----------------
  float portalActive = step(0.0005, uPortal.z);
  vec2 centered = (vUv - uPortal.xy) * vec2(aspect, 1.0);
  float theta = atan(centered.y, centered.x);
  float profile = apertureProfile(theta, uPortalTime, centered);
  float radius = max(uPortal.z, 0.0001) * profile;
  float signedDistance = radius - length(centered);

  // The period of the masthead f3i. stays behind a small organic seal while
  // the page opens around it. The seal keeps its own copper rim and closes
  // into the dot only when the ember lands.
  vec2 sealCentered = (vUv - uSeal.xy) * vec2(aspect, 1.0);
  float sealTheta = atan(sealCentered.y, sealCentered.x);
  float sealProfile = 1.0 + 0.065 * sin(3.0 * sealTheta + 1.15 + uPortalTime * 2.1);
  sealProfile += 0.034 * sin(5.0 * sealTheta - 0.62 - uPortalTime * 2.9);
  sealProfile += 0.014 * sin(8.0 * sealTheta + 2.2 + uPortalTime * 3.6);
  float sealActive = step(0.0005, uSeal.z) * portalActive;
  float sealSD = uSeal.z * sealProfile - length(sealCentered);
  float openDistance = min(signedDistance, mix(1000.0, -sealSD, sealActive));

  float aa = max(fwidth(openDistance) * 1.1, 1.0 / uResolution.y);
  float inside = smoothstep(-aa, aa, openDistance);
  // Before the collision the aperture does not exist: the composite is opaque.
  float alpha = mix(1.0, 1.0 - inside, portalActive);

  // The main rim yields to the seal where the seal holds the opening back.
  float rimVisible = 1.0 - sealActive * smoothstep(-aa, aa, sealSD);
  float rimWidth = mix(0.0022, 0.004, smoothstep(0.02, 0.36, uPortal.z));
  float rim = exp(-pow(signedDistance / rimWidth, 2.0)) * uPortal.w * rimVisible;
  float innerFringe =
    smoothstep(0.0, rimWidth, signedDistance) *
    exp(-max(signedDistance, 0.0) / (rimWidth * 2.6)) *
    uPortal.w * rimVisible;
  float outerAtmosphere =
    exp(-max(-signedDistance, 0.0) / 0.09) * uPortal.w * rimVisible;

  // The perimeter is the last emissive structure of the sequence: a fine
  // white-gold line, a vermilion fringe inside it, and a quiet ember veil out.
  vec3 rimColour =
    linearToSRGB(mix(uEmber, uHot, smoothstep(-rimWidth, rimWidth * 0.35, signedDistance)));
  color += rimColour * (rim * 1.15 + innerFringe * 0.3);
  color += uEmber * outerAtmosphere * 0.04;

  alpha = max(alpha, max(rim * 0.92, innerFringe * 0.62) * portalActive);

  // Brand seal rim: a fine copper ring that brightens as the seal closes,
  // with a warm bleed inside so the held-back dot reads as a live ember knot.
  float sealRimWidth = mix(0.0017, 0.0028, smoothstep(0.0, 0.012, uSeal.z));
  float sealRim = exp(-pow(sealSD / sealRimWidth, 2.0)) * uSeal.w * sealActive;
  float sealInner = exp(-max(sealSD, 0.0) / (sealRimWidth * 2.2)) * uSeal.w * sealActive;
  float sealHalo = exp(-abs(sealSD) / 0.014) * uSeal.w * sealActive;
  vec3 sealColour = linearToSRGB(
    mix(
      mix(uEmber, uAmberBright, 0.8),
      uHot,
      smoothstep(-sealRimWidth, sealRimWidth * 0.45, sealSD)
    )
  );
  color += sealColour * (sealRim * 1.25 + sealInner * 0.42 + sealHalo * 0.2);
  alpha = max(alpha, clamp(sealRim * 0.95 + sealHalo * 0.1, 0.0, 1.0) * portalActive);

  // ---- the copper dot's last flight ----------------------------------------
  if (uEmberDot.w > 0.0005) {
    vec2 relHead = (vUv - uEmberDot.xy) * vec2(aspect, 1.0);
    vec2 relTail = (vUv - uEmberTail.xy) * vec2(aspect, 1.0);
    float headDistance = length(relHead);
    float coreRadius = max(uEmberDot.z, 0.0006);
    float core = smoothstep(coreRadius * 1.08, coreRadius * 0.32, headDistance);
    float corona = exp(-pow(headDistance / (coreRadius * 2.9), 2.0));

    float tail = 0.0;
    if (uEmberTail.w > 0.0005) {
      vec2 segment = relTail - relHead;
      float along =
        clamp(dot(relTail, segment) / max(dot(segment, segment), 1.0e-8), 0.0, 1.0);
      float tailDistance = length(relTail - segment * along);
      float tailWidth = max(uEmberTail.z, 0.0006) * (0.25 + 0.75 * along);
      tail =
        exp(-pow(tailDistance / tailWidth, 2.0)) *
        smoothstep(0.0, 0.32, along) *
        uEmberTail.w;
    }

    float emberCoverage = clamp(uEmberDot.w * (core + corona * 0.38) + tail, 0.0, 1.0);
    vec3 gold = linearToSRGB(mix(uAmberBright, uHot, clamp(core * 0.9 + 0.22, 0.0, 1.0)));
    vec3 stamp = linearToSRGB(mix(uEmber, uVermilion, core * 0.38));
    vec3 emberColour = mix(gold, stamp, uEmberSettle);
    color = mix(color, emberColour, emberCoverage);
    alpha = max(alpha, emberCoverage);
  }

  // A resolution-independent dither: no animated screen noise, no banding.
  color += (hash21(gl_FragCoord.xy) - 0.5) / 255.0;

  outColor = vec4(clamp(color, 0.0, 1.0), clamp(alpha, 0.0, 1.0));
}
`
