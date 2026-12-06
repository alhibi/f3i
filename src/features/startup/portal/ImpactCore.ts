import {
  AdditiveBlending,
  Color,
  GLSL3,
  PlaneGeometry,
  ShaderMaterial,
  Vector3,
  Mesh,
} from 'three'
import { CORE_FRAGMENT, CORE_VERTEX } from '../shaders/particles'
import { PALETTE } from '../shaders/common'

/**
 * The collision core. A soft diamond (the cut dot of the `i` is the identity's
 * smallest mark, so the birth of the application uses the same geometry) with a
 * white-hot centre, a vermilion perimeter and one restrained energy streak.
 * It never becomes a starburst.
 */
export class ImpactCore {
  readonly mesh: Mesh
  readonly glow: Mesh
  readonly geometry: PlaneGeometry
  readonly material: ShaderMaterial

  constructor() {
    this.geometry = new PlaneGeometry(1, 1)
    this.material = new ShaderMaterial({
      glslVersion: GLSL3,
      vertexShader: CORE_VERTEX,
      fragmentShader: CORE_FRAGMENT,
      uniforms: {
        uCore: { value: 0 },
        uTime: { value: 0 },
        uSeed: { value: 3.7 },
        uEmber: { value: new Color(PALETTE.ember) },
        uVermilion: { value: new Color(PALETTE.vermilion) },
        uHot: { value: new Color(PALETTE.hot) },
        uAmber: { value: new Color(PALETTE.amber) },
      },
      transparent: true,
      blending: AdditiveBlending,
      depthWrite: false,
      depthTest: false,
      toneMapped: false,
    })

    this.mesh = new Mesh(this.geometry, this.material)
    this.mesh.frustumCulled = false
    this.mesh.renderOrder = 4
    this.mesh.visible = false

    this.glow = new Mesh(this.geometry, this.material)
    this.glow.frustumCulled = false
    this.glow.renderOrder = 4
    this.glow.visible = false
  }

  setOrigin(origin: Vector3) {
    this.mesh.position.copy(origin)
    this.glow.position.copy(origin)
  }

  update(intensity: number, time: number, size: number) {
    const visible = intensity > 0.0015
    this.mesh.visible = visible
    this.glow.visible = visible
    this.material.uniforms.uCore.value = intensity
    this.material.uniforms.uTime.value = time
    this.mesh.scale.setScalar(size)
    this.glow.scale.setScalar(size)
  }

  dispose() {
    this.geometry.dispose()
    this.material.dispose()
  }
}
