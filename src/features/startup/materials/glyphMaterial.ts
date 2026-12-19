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
import { MARK_METRICS, type GlyphKey } from '../glyphGeometry'

export type GlyphUniforms = Record<string, IUniform>

/** The printed face ink of each voice: the three bands of the mark. */
export const VOICE_INK: Record<GlyphKey, string> = {
  klang: '#1D1812',
  kontext: '#992B24',
  kultur: '#A47F45',
}

/** The Tone is copper, a shade brighter than the gold voice. */
export const TON_INK = '#C08A45'

const palette = {
  uCharcoal: { value: new Color(PALETTE.charcoal) },
  uIvory: { value: new Color(PALETTE.ivory) },
  uAmber: { value: new Color(PALETTE.amber) },
  uAmberBright: { value: new Color(PALETTE.amberBright) },
  uEmber: { value: new Color(PALETTE.ember) },
  uVermilion: { value: new Color(PALETTE.vermilion) },
  uHot: { value: new Color(PALETTE.hot) },
}

/** Anything the shader needs to know about one body's footprint on the mark. */
export type GlyphSurface = {
  offset: { x: number; y: number }
  halfSize: { x: number; y: number }
}

/** One animation uniform set per body, shared by its beauty, bloom and trail materials. */
export function createGlyphUniforms(
  surface: GlyphSurface,
  index: number,
  ink: string,
): GlyphUniforms {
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
    // Cartoon squash and stretch, applied around the body's own centre.
    uSquash: { value: new Vector2(1, 1) },
    // 0 on paper (matte ink), 1 in the dark collision stage (hot mineral).
    uStage: { value: 0 },
    uAlongScale: { value: 0.4 },
    uWordMinX: { value: MARK_METRICS.minX - MARK_METRICS.centerX },
    uWordWidth: { value: MARK_METRICS.width },
    uGlyphCenter: { value: new Vector2(surface.offset.x, surface.offset.y) },
    uGlyphSize: { value: new Vector2(surface.halfSize.x, surface.halfSize.y) },
    uInk: { value: new Color(ink) },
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
