import { HASH, SIMPLEX_3D } from './common'

export const ENVIRONMENT_FRAGMENT = /* glsl */ `
${SIMPLEX_3D}
${HASH}

uniform vec2 uResolution;
uniform float uTime;
uniform float uAmbient;
uniform float uFlash;
uniform float uStage;      // 0 = paper, 1 = dark collision stage
uniform vec3 uInk;
uniform vec3 uCharcoal;
uniform vec3 uAmber;
uniform vec3 uEmber;
uniform vec3 uIvory;
uniform vec4 uLights[3];   // xy = glyph screen uv, z = energy, w = radius
uniform vec4 uShadows[3];  // xy = shadow screen uv, z = width, w = opacity
uniform vec4 uRipples[3];  // xy = contact uv, z = age 0..1, w = strength
uniform vec2 uOrigin;      // the app-frame centre, in uv
uniform vec4 uWord;        // x = half width, y = half height (height units), z = rule draw 0..1

in vec2 vUv;
layout(location = 0) out highp vec4 outColor;

vec3 paperStage(vec2 p, float aspect, float r) {
  vec2 originP = (uOrigin - 0.5) * vec2(aspect, 1.0);
  vec2 fromOrigin = p - originP;
  float rd = length(fromOrigin);
  vec3 paper = uIvory;

  // A soft top light and a barely-there copper halo behind the wordmark.
  paper *= 0.965 + 0.06 * smoothstep(1.3, 0.0, r);
  paper += mix(uAmber, uIvory, 0.62) * exp(-rd * rd * 2.1) * 0.05;

  // Dotted notebook paper: 24 dots across the viewport height, warm and quiet.
  vec2 cell = fract(p * 24.0) - 0.5;
  float dotMask = 1.0 - smoothstep(0.055, 0.105, length(cell));
  paper = mix(paper, uAmber, dotMask * 0.042);

  // Soft contact shadows, one per letter, at a fixed paper floor.
  for (int i = 0; i < 3; i++) {
    vec2 shadowDelta = (vUv - uShadows[i].xy) * vec2(aspect, 1.0);
    vec2 q = vec2(
      shadowDelta.x / max(uShadows[i].z * 1.5, 0.02),
      shadowDelta.y / max(uShadows[i].z * 0.45, 0.01)
    );
    float shade = exp(-dot(q, q)) * uShadows[i].w;
    paper = mix(paper, mix(uInk, uAmber, 0.55), clamp(shade, 0.0, 0.32));
  }

  // Paper pressure ripples: a letter touching the sheet sends out one quiet
  // hairline. They are born at every real landing and never linger.
  for (int i = 0; i < 3; i++) {
    float strength = uRipples[i].w;
    if (strength > 0.001) {
      vec2 delta = (vUv - uRipples[i].xy) * vec2(aspect, 1.0);
      float age = clamp(uRipples[i].z, 0.0, 1.0);
      float radius = mix(0.011, 0.052, pow(age, 0.62));
      float width = mix(0.0026, 0.005, age);
      float ring = exp(-pow((length(delta) - radius) / width, 2.0));
      paper = mix(paper, mix(uAmber, uInk, 0.3), ring * strength * 0.17);
    }
  }

  // Light spill from the glyphs: the paper warms under a hopping letter.
  for (int i = 0; i < 3; i++) {
    vec2 lightPos = (uLights[i].xy - 0.5) * vec2(aspect, 1.0);
    float distanceToLight = length(p - lightPos);
    float radius = max(uLights[i].w, 0.05);
    paper += uAmber * exp(-distanceToLight / radius * 2.6) * uLights[i].z * 0.045;
  }

  // The baseline rule under the wordmark: a single copper hairline that draws
  // outward from the centre while the letters settle, then leaves with paper.
  float draw = clamp(uWord.z, 0.0, 1.0);
  if (draw > 0.001) {
    float ruleY = originP.y - uWord.y - 0.016;
    float reach = uWord.x * 1.06;
    float head = reach * draw;
    float lineX = abs(p.x - originP.x);
    float drawn = 1.0 - smoothstep(head - 0.01, head + 0.002, lineX);
    float px = max(fwidth(p.y), 0.0004);
    float line = 1.0 - smoothstep(0.55, 1.45, abs(p.y - ruleY) / px);
    // A small diamond that rides the leading edge of the rule.
    vec2 endP = vec2(abs(p.x - originP.x) - head, p.y - ruleY);
    float tip = 1.0 - smoothstep(0.0032, 0.006, abs(endP.x) + abs(endP.y));
    paper = mix(paper, mix(uAmber, uInk, 0.2), line * drawn * 0.42);
    paper = mix(paper, uAmber, tip * draw * 0.6);
  }

  // Fibre grain, fixed to the screen so the sheet does not crawl.
  paper += (hash21(gl_FragCoord.xy) - 0.5) * 0.008;
  return max(paper, vec3(0.0));
}

vec3 darkStage(vec2 p, float r, float aspect) {
  // Deep, warm darkness rather than a flat clear colour.
  vec3 color = mix(uCharcoal * 0.55, uInk * 0.52, smoothstep(0.0, 1.15, r));
  color += uInk * 0.45;

  // One very slow, very quiet atmospheric field.
  float smoke = fbm3(vec3(p * 1.5, uTime * 0.035));
  color += mix(uAmber, uEmber, 0.35) * smoke * 0.018 * uAmbient;

  // A soft vertical membrane gives the space a physical floor/ceiling.
  color += uCharcoal * (1.0 - smoothstep(-0.75, 0.55, p.y)) * 0.24;
  color += uAmber * exp(-abs(p.y + 0.44) * 6.5) * 0.014 * uAmbient;

  // Secondary light spill from the glyphs themselves.
  for (int i = 0; i < 3; i++) {
    vec2 lightPos = (uLights[i].xy - 0.5) * vec2(aspect, 1.0);
    float distanceToLight = length(p - lightPos);
    float radius = max(uLights[i].w, 0.05);
    float falloff = exp(-distanceToLight / radius * 2.2);
    color += mix(uEmber, uAmber, 0.6) * falloff * uLights[i].z * 0.14;
  }

  return color;
}

void main() {
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);
  float r = length(p);

  // Coherent uniform branch: paper never pays for the dark-stage fbm, and the
  // dark stage never pays for the paper grain and dot grid.
  vec3 color;
  if (uStage < 0.001) {
    color = paperStage(p, aspect, r);
  } else if (uStage > 0.999) {
    color = darkStage(p, r, aspect);
  } else {
    color = mix(paperStage(p, aspect, r), darkStage(p, r, aspect), uStage);
  }

  // Residual illumination left by the collision.
  vec2 impactPoint = (uOrigin - 0.5) * vec2(aspect, 1.0);
  float impactDistance = length(p - impactPoint);
  color += uAmber * exp(-impactDistance * 4.0) * uFlash * 0.05;
  color += uIvory * exp(-impactDistance * 10.0) * uFlash * 0.025;

  // Vignette and a static dither to avoid banding.
  color *= 1.0 - smoothstep(0.34, 1.28, r) * 0.62 * uStage;
  color += (hash21(gl_FragCoord.xy) - 0.5) * 0.003;

  outColor = vec4(max(color * uAmbient, vec3(0.0)), 1.0);
}
`

export const TRAIL_FADE_FRAGMENT = /* glsl */ `
uniform sampler2D tPrev;
uniform vec2 uTexel;
uniform float uDecay;

in vec2 vUv;
layout(location = 0) out highp vec4 outColor;

void main() {
  // Five-tap dissipation: keeps the accumulation spatial instead of pixel-sharp.
  vec2 ox = vec2(uTexel.x * 1.8, 0.0);
  vec2 oy = vec2(0.0, uTexel.y * 1.8);
  vec3 center = texture(tPrev, vUv).rgb;
  vec3 blur = center * 0.28;
  blur += texture(tPrev, vUv + ox).rgb * 0.12;
  blur += texture(tPrev, vUv - ox).rgb * 0.12;
  blur += texture(tPrev, vUv + oy).rgb * 0.12;
  blur += texture(tPrev, vUv - oy).rgb * 0.12;
  blur += texture(tPrev, vUv + ox + oy).rgb * 0.06;
  blur += texture(tPrev, vUv - ox - oy).rgb * 0.06;
  blur += texture(tPrev, vUv + ox - oy).rgb * 0.06;
  blur += texture(tPrev, vUv - ox + oy).rgb * 0.06;
  outColor = vec4(blur * uDecay, 1.0);
}
`
