import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  GLSL3,
  Points,
  ShaderMaterial,
  Vector3,
} from 'three'
import {
  GLYPH_FRAGMENT_VERTEX,
  IMPACT_FRAGMENTS_VERTEX,
  SPARK_FRAGMENT,
} from '../shaders/particles'
import type { GlyphFragments } from '../glyphGeometry'
import type { GlyphUniforms } from '../materials/glyphMaterial'

function mulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export type GlyphFragmentCloud = {
  beauty: Points
  glow: Points
  geometry: BufferGeometry
  material: ShaderMaterial
  setPixelRatio: (value: number) => void
  dispose: () => void
}

/**
 * Surface-derived fragments for one glyph. Their origins are sampled from the
 * glyph's actual outline at build time, so they detach from the real silhouette
 * (bevel points included) rather than from a generic box.
 */
export function createGlyphFragmentCloud(
  asset: { fragments: GlyphFragments },
  sharedUniforms: GlyphUniforms,
  pixelRatio: number,
): GlyphFragmentCloud {
  const { fragments } = asset
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(fragments.origins, 3))
  geometry.setAttribute('aDirection', new BufferAttribute(fragments.directions, 3))
  geometry.setAttribute('aSeed', new BufferAttribute(fragments.seeds, 1))
  geometry.setAttribute('aDelay', new BufferAttribute(fragments.delays, 1))
  geometry.setAttribute('aSize', new BufferAttribute(fragments.sizes, 1))

  const material = new ShaderMaterial({
    glslVersion: GLSL3,
    vertexShader: GLYPH_FRAGMENT_VERTEX,
    fragmentShader: SPARK_FRAGMENT,
    uniforms: {
      ...sharedUniforms,
      uPixelRatio: { value: pixelRatio },
      uSizeScale: { value: 1 },
    },
    transparent: true,
    blending: AdditiveBlending,
    depthWrite: false,
    depthTest: true,
    toneMapped: false,
  })

  const beauty = new Points(geometry, material)
  beauty.frustumCulled = false
  beauty.renderOrder = 2

  const glow = new Points(geometry, material)
  glow.frustumCulled = false
  glow.renderOrder = 2

  return {
    beauty,
    glow,
    geometry,
    material,
    setPixelRatio(value: number) {
      material.uniforms.uPixelRatio.value = value
    },
    dispose() {
      geometry.dispose()
      material.dispose()
    },
  }
}

export class ImpactSparks {
  readonly points: Points
  readonly glow: Points
  readonly material: ShaderMaterial
  readonly geometry: BufferGeometry
  private readonly maxCount: number

  constructor(count = 120, seed = 0x51ed270b) {
    this.maxCount = count
    const random = mulberry32(seed)

    const positions = new Float32Array(count * 3)
    const directions = new Float32Array(count * 3)
    const seeds = new Float32Array(count)
    const speeds = new Float32Array(count)
    const sizes = new Float32Array(count)

    for (let i = 0; i < count; i += 1) {
      const theta = random() * Math.PI * 2
      const cosPhi = random() * 2 - 1
      const sinPhi = Math.sqrt(Math.max(0, 1 - cosPhi * cosPhi))
      directions[i * 3] = Math.cos(theta) * sinPhi
      directions[i * 3 + 1] = Math.sin(theta) * sinPhi * 0.85
      directions[i * 3 + 2] = cosPhi * 0.4
      seeds[i] = random()
      speeds[i] = 0.28 + Math.pow(random(), 1.7) * 1.1
      sizes[i] = 1.1 + random() * 2.2
    }

    this.geometry = new BufferGeometry()
    this.geometry.setAttribute('position', new BufferAttribute(positions, 3))
    this.geometry.setAttribute('aDirection', new BufferAttribute(directions, 3))
    this.geometry.setAttribute('aSeed', new BufferAttribute(seeds, 1))
    this.geometry.setAttribute('aSpeed', new BufferAttribute(speeds, 1))
    this.geometry.setAttribute('aSize', new BufferAttribute(sizes, 1))

    this.material = new ShaderMaterial({
      glslVersion: GLSL3,
      vertexShader: IMPACT_FRAGMENTS_VERTEX,
      fragmentShader: SPARK_FRAGMENT,
      uniforms: {
        uT: { value: 0 },
        uPixelRatio: { value: 1 },
      },
      transparent: true,
      blending: AdditiveBlending,
      depthWrite: false,
      depthTest: false,
      toneMapped: false,
    })

    this.points = new Points(this.geometry, this.material)
    this.points.frustumCulled = false
    this.points.renderOrder = 3

    this.glow = new Points(this.geometry, this.material)
    this.glow.frustumCulled = false
    this.glow.renderOrder = 3
  }

  setPixelRatio(value: number) {
    this.material.uniforms.uPixelRatio.value = value
  }

  setFraction(fraction: number) {
    this.geometry.setDrawRange(0, Math.max(0, Math.floor(this.maxCount * fraction)))
  }

  update(life: number) {
    this.material.uniforms.uT.value = life
    const visible = life > 0.0005 && life < 1.15
    this.points.visible = visible
    this.glow.visible = visible
  }

  setOrigin(origin: Vector3) {
    this.points.position.copy(origin)
    this.glow.position.copy(origin)
  }

  dispose() {
    this.geometry.dispose()
    this.material.dispose()
  }
}
