import { HASH } from './common'

export const ATMOSPHERE_VERTEX = /* glsl */ `
uniform float uTime;
uniform float uPixelRatio;
uniform float uAmbient;
uniform vec3 uGlyphPos[3];
uniform float uGlyphEnergy[3];
uniform vec4 uImpact;

in float aSeed;
in float aSize;

out vec3 vColor;
out float vAlpha;

void main() {
  vec3 p = position;
  float t = uTime;

  p.x += sin(t * (0.09 + aSeed * 0.08) + aSeed * 21.0) * 0.09;
  p.y += cos(t * (0.07 + aSeed * 0.06) + aSeed * 34.0) * 0.06;
  p.z += sin(t * 0.06 + aSeed * 11.0) * 0.11;

  float light = 0.0;
  for (int i = 0; i < 3; i++) {
    float distanceToGlyph = length(p - uGlyphPos[i]);
    light += exp(-distanceToGlyph * 1.7) * uGlyphEnergy[i];
  }

  vec3 impactDelta = p - uImpact.xyz;
  float push = uImpact.w * exp(-length(impactDelta) * 1.3);
  p += normalize(impactDelta + 1e-4) * push * 0.2;

  vec4 viewPosition = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * viewPosition;
  gl_PointSize =
    aSize * uPixelRatio * (0.65 + 0.55 * (1.0 - clamp(-viewPosition.z / 13.0, 0.0, 1.0)));

  vColor = mix(vec3(0.6, 0.53, 0.43), vec3(1.0, 0.78, 0.5), clamp(light * 1.2, 0.0, 1.0));
  vAlpha =
    (0.06 + 0.4 * clamp(light, 0.0, 1.0)) *
    (0.35 + 0.65 * uAmbient) *
    (0.45 + 0.55 * aSeed);
}

`

export const ATMOSPHERE_FRAGMENT = /* glsl */ `
in vec3 vColor;
in float vAlpha;

layout(location = 0) out highp vec4 outColor;

void main() {
  float distanceToCenter = length(gl_PointCoord - 0.5) * 2.0;
  float alpha = (1.0 - smoothstep(0.1, 1.0, distanceToCenter)) * vAlpha;
  if (alpha < 0.002) discard;
  outColor = vec4(vColor, alpha);
}
`

export const GLYPH_FRAGMENT_VERTEX = /* glsl */ `
uniform float uMorph;
uniform float uTime;
uniform float uPixelRatio;
uniform float uSizeScale;

in vec3 aDirection;
in float aSeed;
in float aDelay;
in float aSize;

out vec3 vColor;
out float vAlpha;

void main() {
  float t = clamp((uMorph - aDelay) / 0.65, 0.0, 1.0);

  vec3 p = position;
  p += aDirection * (t * t + t * 0.14);
  p += vec3(
    sin(aSeed * 17.0 + uTime * 2.4),
    cos(aSeed * 13.0 + uTime * 2.0),
    sin(aSeed * 7.0 + uTime * 1.7)
  ) * 0.07 * t;

  float life = smoothstep(0.0, 0.1, t) * (1.0 - smoothstep(0.62, 1.0, t));

  vec4 viewPosition = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * viewPosition;
  gl_PointSize = aSize * uSizeScale * uPixelRatio * (1.0 - 0.55 * t);

  vColor = mix(vec3(0.85, 0.24, 0.12), vec3(1.0, 0.86, 0.66), pow(aSeed, 1.4));
  vAlpha = life * 0.85;
}
`

export const SPARK_FRAGMENT = /* glsl */ `
${HASH}

in vec3 vColor;
in float vAlpha;

layout(location = 0) out highp vec4 outColor;

void main() {
  vec2 offset = gl_PointCoord - 0.5;
  float d = length(offset) * 2.0;
  float alpha = 1.0 - smoothstep(0.0, 1.0, d);
  alpha *= alpha;
  if (alpha * vAlpha < 0.002) discard;
  outColor = vec4(vColor * (0.8 + 0.5 * hash21(gl_PointCoord)), alpha * vAlpha);
}
`

export const IMPACT_FRAGMENTS_VERTEX = /* glsl */ `
uniform float uT;
uniform float uPixelRatio;

in vec3 aDirection;
in float aSeed;
in float aSpeed;
in float aSize;

out vec3 vColor;
out float vAlpha;

void main() {
  float t = uT;
  vec3 p = aDirection * (aSpeed * (1.0 - exp(-t * 2.2)) * (0.8 + 0.55 * aSeed));
  p.y -= 0.055 * t * t;

  vec4 viewPosition = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * viewPosition;
  gl_PointSize = aSize * uPixelRatio * (1.0 - 0.7 * smoothstep(0.2, 1.1, t));

  vAlpha = smoothstep(0.0, 0.03, t) * (1.0 - smoothstep(0.35, 1.1, t));
  vColor = mix(vec3(1.0, 0.3, 0.14), vec3(1.0, 0.94, 0.82), pow(aSeed, 2.0));
}
`

export const CORE_VERTEX = /* glsl */ `
out vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

export const CORE_FRAGMENT = /* glsl */ `
uniform float uCore;
uniform float uTime;
uniform float uSeed;
uniform vec3 uEmber;
uniform vec3 uVermilion;
uniform vec3 uHot;
uniform vec3 uAmber;

in vec2 vUv;
layout(location = 0) out highp vec4 outColor;

void main() {
  vec2 p = (vUv - 0.5) * 2.0;

  // A crisp diamond with a small soft halo, echoing the cut dot of the i. The
  // shape stays tight: a bright mark, not a starburst or a wash of orange.
  float d = abs(p.x) * 1.18 + abs(p.y) * 1.62;
  float body = pow(max(0.0, 1.0 - d), 2.4);
  float halo = exp(-d * 3.4) * 0.055;
  float angle = atan(p.y, p.x);
  float shimmer = 0.88 + 0.12 * sin(angle * 4.0 + uTime * 5.0 + uSeed);

  vec3 color = mix(uEmber, uVermilion, smoothstep(0.1, 0.6, body));
  color = mix(color, uHot, smoothstep(0.35, 0.95, body));
  color *= (body * 1.85 + halo) * shimmer;
  color += uHot * pow(body, 4.0) * 0.85;
  // Short horizontal glint — the smallest possible lens streak.
  color += mix(uAmber, uHot, 0.6) * exp(-abs(p.y) * 42.0) * exp(-abs(p.x) * 4.2) * 0.14;

  outColor = vec4(color * uCore, 1.0);
}
`
