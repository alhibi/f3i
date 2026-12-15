import {
  AdditiveBlending,
  Color,
  FrontSide,
  GLSL3,
  NormalBlending,
  ShaderMaterial,
  Vector2,
  Vector3,
  type IUniform,
} from 'three'
import { GLYPH_FRAGMENT, GLYPH_VERTEX } from '../shaders/glyph'
import { PALETTE } from '../shaders/common'
import { WORDMARK_METRICS, type GlyphAsset } from '../glyphGeometry'

export type GlyphUniforms = Record<string, IUniform>

const palette = {
  uInk: { value: new Color(PALETTE.ink) },
  uCharcoal: { value: new Color(PALETTE.charcoal) },
  uIvory: { value: new Color(PALETTE.ivory) },
  uAmber: { value: new Color(PALETTE.amber) },
  uAmberBright: { value: new Color(PALETTE.amberBright) },
  uEmber: { value: new Color(PALETTE.ember) },
  uVermilion: { value: new Color(PALETTE.vermilion) },
  uHot: { value: new Color(PALETTE.hot) },
}

/** One animation uniform set per glyph, shared by its beauty, bloom and trail materials. */
export function createGlyphUniforms(asset: GlyphAsset, index: number): GlyphUniforms {
  return {
    uTime: { value: 0 },
    uSeed: { value: 1.7 + index * 2.31 },
    uReveal: { value: 0 },
    uIgnite: { value: 0 },
    uMorph: { value: 0 },
    uDim: { value: 1 },
    uNoiseScale: { value: 0.045 + index * 0.004 },
    uVelocityView: { value: new Vector3(1, 0, 0) },
    uStretch: { value: 0 },
    // Cartoon squash and stretch, applied around the glyph's own centre.
    uSquash: { value: new Vector2(1, 1) },
    // 0 on paper (matte ink), 1 in the dark collision stage (hot mineral).
    uStage: { value: 0 },
    uAlongScale: { value: 0.4 },
    uWordMinX: { value: WORDMARK_METRICS.minX - WORDMARK_METRICS.centerX },
    uWordWidth: { value: WORDMARK_METRICS.width },
    uGlyphCenter: { value: new Vector2(asset.offset.x, asset.offset.y) },
    uGlyphSize: { value: new Vector2(asset.halfSize.x, asset.halfSize.y) },
    // The detached accent mark (the dot of the i): copper colour and a small
    // secondary lift driven per frame by the choreography.
    uAccentCenter: {
      value: new Vector2(asset.accent?.x ?? 0, asset.accent?.y ?? 0),
    },
    uAccentSize: {
      value: new Vector2(asset.accent?.halfWidth ?? 0, asset.accent?.halfHeight ?? 0),
    },
    uDotLift: { value: 0 },
    ...palette,
  }
}

export function createGlyphMaterial(
  uniforms: GlyphUniforms,
  variant: 'beauty' | 'glow',
  glowGain = 1,
): ShaderMaterial {
  return new ShaderMaterial({
    glslVersion: GLSL3,
    vertexShader: GLYPH_VERTEX,
    fragmentShader: GLYPH_FRAGMENT,
    uniforms: {
      ...uniforms,
      uGlowGain: { value: glowGain },
    },
    defines: variant === 'glow' ? { GLOW_PASS: '' } : {},
    side: FrontSide,
    transparent: variant === 'glow',
    blending: variant === 'glow' ? AdditiveBlending : NormalBlending,
    depthWrite: variant === 'glow' ? false : true,
    depthTest: variant === 'glow' ? false : true,
    toneMapped: false,
  })
}

