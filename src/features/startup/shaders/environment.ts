import { HASH, SIMPLEX_3D } from './common'

export const ENVIRONMENT_VERTEX = /* glsl */ `
out vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`

export const ENVIRONMENT_FRAGMENT = /* glsl */ `
${SIMPLEX_3D}
${HASH}

uniform vec2 uResolution;
uniform float uTime;
uniform float uAmbient;
uniform float uFlash;
uniform vec3 uInk;
uniform vec3 uCharcoal;
uniform vec3 uAmber;
uniform vec3 uEmber;
uniform vec3 uIvory;
uniform vec4 uLights[3];
uniform vec2 uImpact;

in vec2 vUv;
layout(location = 0) out highp vec4 outColor;

void main() {
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);
  float r = length(p);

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
    color += mix(uEmber, uAmber, 0.6) * falloff * uLights[i].z * 0.2;
  }

  // Residual illumination left by the collision.
  vec2 impactPoint = (uImpact - 0.5) * vec2(aspect, 1.0);
  float impactDistance = length(p - impactPoint);
  color += uAmber * exp(-impactDistance * 4.0) * uFlash * 0.05;
  color += uIvory * exp(-impactDistance * 10.0) * uFlash * 0.025;

  // Vignette and a static dither to avoid banding.
  color *= 1.0 - smoothstep(0.34, 1.28, r) * 0.62;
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
