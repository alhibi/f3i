import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Points,
  ShaderMaterial,
  Vector3,
  Vector4,
  GLSL3,
} from 'three'
import { ATMOSPHERE_FRAGMENT, ATMOSPHERE_VERTEX } from '../shaders/particles'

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

/**
 * Environmental dust. It is not decoration for its own sake: the motes exist in
 * the same 3D space as the glyphs, receive their light, and give the camera
 * movement and the glyph depth something to measure themselves against.
 * All motion is evaluated in the vertex shader, so the CPU never touches a
 * particle after construction.
 */
export class Atmosphere {
  readonly points: Points
  readonly material: ShaderMaterial
  readonly geometry: BufferGeometry
  private readonly count: number
  private readonly glyphPositions: Vector3[]
  private readonly glyphEnergy: number[]

  constructor(count: number, halfWidth: number, halfHeight: number, seed = 1877) {
    this.count = count
    const random = mulberry32(seed)

    const positions = new Float32Array(count * 3)
    const seeds = new Float32Array(count)
    const sizes = new Float32Array(count)

    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (random() * 2 - 1) * halfWidth * 1.7
      positions[i * 3 + 1] = (random() * 2 - 1) * halfHeight * 1.7
      positions[i * 3 + 2] = -4.2 + random() * 6.4
      seeds[i] = random()
      sizes[i] = 0.9 + random() * 2.1
    }

    this.geometry = new BufferGeometry()
    this.geometry.setAttribute('position', new BufferAttribute(positions, 3))
    this.geometry.setAttribute('aSeed', new BufferAttribute(seeds, 1))
    this.geometry.setAttribute('aSize', new BufferAttribute(sizes, 1))

    this.glyphPositions = [new Vector3(), new Vector3(), new Vector3()]
    this.glyphEnergy = [0, 0, 0]

    this.material = new ShaderMaterial({
      glslVersion: GLSL3,
      vertexShader: ATMOSPHERE_VERTEX,
      fragmentShader: ATMOSPHERE_FRAGMENT,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: 1 },
        uAmbient: { value: 0 },
        uGlyphPos: { value: this.glyphPositions },
        uGlyphEnergy: { value: this.glyphEnergy },
        uImpact: { value: new Vector4(0, 0, 0, 0) },
      },
      transparent: true,
      blending: AdditiveBlending,
      depthWrite: false,
      depthTest: true,
      toneMapped: false,
    })

    this.points = new Points(this.geometry, this.material)
    this.points.frustumCulled = false
    this.points.renderOrder = -1
  }

  setPixelRatio(value: number) {
    this.material.uniforms.uPixelRatio.value = value
  }

  setFraction(fraction: number) {
    this.geometry.setDrawRange(0, Math.max(0, Math.floor(this.count * fraction)))
  }

  update(
    time: number,
    ambient: number,
    glyphPositions: Vector3[],
    glyphEnergy: number[],
    impactPoint: Vector3,
    impactEnergy: number,
  ) {
    const uniforms = this.material.uniforms
    uniforms.uTime.value = time
    uniforms.uAmbient.value = ambient
    for (let i = 0; i < 3; i += 1) {
      this.glyphPositions[i].copy(glyphPositions[i])
      this.glyphEnergy[i] = glyphEnergy[i]
    }
    ;(uniforms.uImpact.value as Vector4).set(
      impactPoint.x,
      impactPoint.y,
      impactPoint.z,
      impactEnergy,
    )
  }

  dispose() {
    this.geometry.dispose()
    this.material.dispose()
  }
}
