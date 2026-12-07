import {
  Color,
  Euler,
  HalfFloatType,
  GLSL3,
  LinearFilter,
  NoBlending,
  NoToneMapping,
  PerspectiveCamera,
  Quaternion,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  Vector2,
  Vector3,
  Vector4,
  WebGLRenderer,
  WebGLRenderTarget,
  type IUniform,
  Mesh,
} from 'three'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { FullScreenQuad, Pass } from 'three/examples/jsm/postprocessing/Pass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'

import { COMPOSITE_FRAGMENT, COMPOSITE_VERTEX } from './shaders/composite'
import { ENVIRONMENT_FRAGMENT, TRAIL_FADE_FRAGMENT } from './shaders/environment'
import { PALETTE } from './shaders/common'
import { buildGlyphAssets, WORDMARK_METRICS, type GlyphAsset } from './glyphGeometry'
import { createGlyphMaterial, createGlyphUniforms } from './materials/glyphMaterial'
import { Atmosphere } from './particles/Atmosphere'
import { IntroAudio } from './audio'
import { createGlyphFragmentCloud, ImpactSparks } from './particles/Fragments'
import { ImpactCore } from './portal/ImpactCore'
import {
  ARRIVAL_MS,
  BREATH_PHASE,
  buildConvergenceCurve,
  buildPathTable,
  HOME_DEPTH,
  HOME_ROTATION,
  hopEnd,
  sampleHopTrack,
  sampleTrack,
  type HopSample,
  type PathTable,
  type TrackSample,
  type ViewFrame,
} from './choreography'
import {
  INTRO_DURATION_MS,
  createIntroState,
  createIntroTimeline,
  phaseAt,
  type IntroState,
} from './StartupTimeline'

const CAMERA_Z = 6.4
const DEG = Math.PI / 180
const GLOW_LAYER = 1
const TRAIL_LAYER = 2
const ATOM_COUNT = 150

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))
const smooth = (value: number) => {
  const t = clamp(value, 0, 1)
  return t * t * (3 - 2 * t)
}
const easeOutCubic = (value: number) => 1 - Math.pow(1 - clamp(value, 0, 1), 3)

/** Standard bounce-out: the letter lands, bounces, and settles. */
const easeOutBounce = (value: number) => {
  const t = clamp(value, 0, 1)
  const n = 7.5625
  const d = 2.75
  if (t < 1 / d) return n * t * t
  if (t < 2 / d) {
    const x = t - 1.5 / d
    return n * x * x + 0.75
  }
  if (t < 2.5 / d) {
    const x = t - 2.25 / d
    return n * x * x + 0.9375
  }
  const x = t - 2.625 / d
  return n * x * x + 0.984375
}

export type StartupQuality = {
  tier: number
  scale: number
  dpr: number
  glow: number
  trail: number
  particles: number
}

export type StartupStats = {
  timeMs: number
  phase: string
  fps: number
  frameMs: number
  quality: StartupQuality
  bloomSize: string
  trailSize: string
  bufferSize: string
  drawCalls: number
  triangles: number
  gpu: string
  webgl: string
  paused: boolean
}

export type StartupSceneOptions = {
  host: HTMLElement
  appFrame: HTMLElement | null
  debug: boolean
  onComplete: () => void
  onFatal: (reason: string) => void
  onStats?: (stats: StartupStats) => void
}

type GlyphRig = {
  asset: GlyphAsset
  uniforms: Record<string, IUniform>
  mesh: Mesh
  glow: Mesh
  fragmentCloud: ReturnType<typeof createGlyphFragmentCloud>
  beautyMaterial: ShaderMaterial
  glowMaterial: ShaderMaterial
  home: Vector3
  homeQuaternion: Quaternion
  convergence: PathTable
  alongScale: number
  tangent: Vector3
  visible: boolean
}

class EmissiveLayerPass extends Pass {
  constructor(
    private readonly scene: Scene,
    private readonly camera: PerspectiveCamera,
    private readonly layer: number,
  ) {
    super()
    this.needsSwap = false
  }

  render(
    renderer: WebGLRenderer,
    _writeBuffer: WebGLRenderTarget,
    readBuffer: WebGLRenderTarget,
  ) {
    const previousAutoClear = renderer.autoClear
    const previousClearColor = renderer.getClearColor(new Color())
    const previousClearAlpha = renderer.getClearAlpha()
    const previousTarget = renderer.getRenderTarget()

    renderer.setRenderTarget(readBuffer)
    renderer.setClearColor(0x000000, 1)
    renderer.autoClear = true
    renderer.clear()

    this.camera.layers.set(this.layer)
    renderer.render(this.scene, this.camera)
    this.camera.layers.set(0)

    renderer.setRenderTarget(previousTarget)
    renderer.autoClear = previousAutoClear
    renderer.setClearColor(previousClearColor, previousClearAlpha)
  }
}

class CopyToTargetPass extends Pass {
  private readonly quad: FullScreenQuad
  private readonly material: ShaderMaterial

  constructor(private readonly target: WebGLRenderTarget) {
    super()
    this.needsSwap = false
    this.material = new ShaderMaterial({
      glslVersion: GLSL3,
      vertexShader: COMPOSITE_VERTEX,
      fragmentShader: /* glsl */ `
        uniform sampler2D tDiffuse;
        in vec2 vUv;
        layout(location = 0) out highp vec4 outColor;
        void main() {
          outColor = texture(tDiffuse, vUv);
        }
      `,
      uniforms: { tDiffuse: { value: null } },
      depthTest: false,
      depthWrite: false,
      blending: NoBlending,
      toneMapped: false,
    })
    this.quad = new FullScreenQuad(this.material)
  }

  render(
    renderer: WebGLRenderer,
    _writeBuffer: WebGLRenderTarget,
    readBuffer: WebGLRenderTarget,
  ) {
    this.material.uniforms.tDiffuse.value = readBuffer.texture
    const previousTarget = renderer.getRenderTarget()
    renderer.setRenderTarget(this.target)
    this.quad.render(renderer)
    renderer.setRenderTarget(previousTarget)
  }

  dispose() {
    this.quad.dispose()
    this.material.dispose()
  }
}

/**
 * The complete real-time start-up cinematic: WebGL2 renderer, three glyphs with
 * custom extrusion + material, GSAP-driven state, selective bloom, temporal
 * trails, GPU particles and the shader aperture that reveals the real DOM.
 *
 * One RAF loop drives everything. React never participates after mount.
 */
export class StartupScene {
  private readonly options: StartupSceneOptions
  private readonly renderer: WebGLRenderer
  private readonly canvas: HTMLCanvasElement
  private readonly camera: PerspectiveCamera
  private readonly scene = new Scene()
  private readonly emissiveScene = new Scene()

  private readonly assets: GlyphAsset[]
  private readonly rigs: GlyphRig[] = []
  private readonly environmentMaterial: ShaderMaterial
  private readonly environmentQuad: FullScreenQuad
  private readonly compositeMaterial: ShaderMaterial
  private readonly compositeQuad: FullScreenQuad
  private readonly trailFadeMaterial: ShaderMaterial
  private readonly trailFadeQuad: FullScreenQuad

  private readonly atmosphere: Atmosphere
  private readonly sparks: ImpactSparks
  private readonly core: ImpactCore

  private readonly beautyTarget: WebGLRenderTarget
  private trailA: WebGLRenderTarget
  private trailB: WebGLRenderTarget
  private trailRead: WebGLRenderTarget
  private trailWrite: WebGLRenderTarget
  private readonly bloomResult: WebGLRenderTarget
  private readonly bloomComposer: EffectComposer
  private readonly bloomPass: UnrealBloomPass
  private readonly bloomCopyPass: CopyToTargetPass

  private readonly state: IntroState
  private readonly timeline: gsap.core.Timeline

  private readonly view: ViewFrame = {
    halfWidth: 1,
    halfHeight: 1,
    origin: new Vector3(),
  }
  private readonly frameOrigin = new Vector3()
  private readonly portalUv = new Vector2(0.5, 0.5)
  private emWorld = 1
  private maxPortalRadius = 1.8

  private quality: StartupQuality
  private readonly baseDpr: number
  private readonly trailSize = new Vector2(1, 1)
  private readonly bloomSize = new Vector2(1, 1)

  private raf = 0
  private elapsed = 0
  private lastFrame = 0
  private lastTierChange = 0
  private readonly frameSamples: number[] = []
  private lastCalls = 0
  private lastTriangles = 0
  private paused = false
  private completed = false
  private destroyed = false
  private revealing = false
  private lastStatsAt = 0
  private lastFps = 0
  private bloomScale = 1
  private trailScale = 1
  private readonly audio = new IntroAudio()
  private impactSoundPlayed = false
  private darkStageApplied = false
  private readonly gpu: string
  private readonly webglVersion: string

  private readonly scratchPosition = new Vector3()
  private readonly scratchProjection = new Vector3()
  private readonly scratchSample: TrackSample = {
    position: new Vector3(),
    tangent: new Vector3(),
    speed: 0,
    accel: 0,
  }
  private readonly scratchEuler = new Euler(0, 0, 0, 'YXZ')
  private readonly scratchHop: HopSample = {
    position: new Vector3(),
    tangent: new Vector3(),
    airborne: 0,
    land: 0,
    takeoff: 0,
    phase: 0,
  }
  private readonly shadowUniforms = [new Vector4(), new Vector4(), new Vector4()]
  private readonly scratchQuaternion = new Quaternion()
  private readonly glyphPositions = [new Vector3(), new Vector3(), new Vector3()]
  private readonly lightEnergies = [0, 0, 0]
  private readonly heatUniforms = [new Vector4(), new Vector4(), new Vector4()]
  private readonly lightUniforms = [new Vector4(), new Vector4(), new Vector4()]

  constructor(options: StartupSceneOptions) {
    this.options = options
    this.state = createIntroState()
    this.timeline = createIntroTimeline(this.state)
    this.assets = buildGlyphAssets()

    this.canvas = document.createElement('canvas')
    this.canvas.className = 'intro-canvas'
    this.canvas.setAttribute('aria-hidden', 'true')

    this.renderer = new WebGLRenderer({
      canvas: this.canvas,
      alpha: true,
      antialias: false,
      premultipliedAlpha: false,
      powerPreference: 'high-performance',
      stencil: false,
      depth: true,
    })
    // Only expose the canvas once the renderer exists; a throw above must not
    // leave an orphaned element in the stage.
    options.host.appendChild(this.canvas)
    this.renderer.setClearColor(0x000000, 0)
    this.renderer.outputColorSpace = SRGBColorSpace
    this.renderer.toneMapping = NoToneMapping
    this.renderer.autoClear = true
    this.renderer.debug.onShaderError = (gl, program) => {
      if (this.destroyed) return
      const programLog = gl.getProgramInfoLog(program) ?? ''
      const shaderLog = (gl.getAttachedShaders(program) ?? [])
        .map((shader) => gl.getShaderInfoLog(shader) ?? '')
        .filter(Boolean)
        .join('\n')
      const log = [programLog, shaderLog].filter(Boolean).join('\n') || 'shader link failed'
      this.options.onFatal(`shader-compile-failed\n${log.slice(0, 1200)}`)
    }

    const context = this.renderer.getContext()
    this.webglVersion = context instanceof WebGL2RenderingContext ? 'WebGL2' : 'WebGL'
    const debugInfo = context.getExtension('WEBGL_debug_renderer_info')
    this.gpu = debugInfo
      ? String(context.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL))
      : 'unavailable'

    this.baseDpr = Math.min(Math.max(window.devicePixelRatio || 1, 1.25), 2)
    this.quality = {
      tier: 0,
      scale: 1,
      dpr: this.baseDpr,
      glow: 0.5,
      trail: 0.5,
      particles: 1,
    }

    this.camera = new PerspectiveCamera(33, 1, 0.1, 60)
    this.camera.position.set(0, 0, CAMERA_Z)
    // View geometry only: the materials and render targets do not exist yet.
    this.updateView()

    this.beautyTarget = new WebGLRenderTarget(1, 1, {
      type: HalfFloatType,
      minFilter: LinearFilter,
      magFilter: LinearFilter,
      depthBuffer: true,
      stencilBuffer: false,
    })
    this.bloomResult = new WebGLRenderTarget(1, 1, {
      type: HalfFloatType,
      minFilter: LinearFilter,
      magFilter: LinearFilter,
      depthBuffer: false,
      stencilBuffer: false,
    })
    this.trailA = this.createTrailTarget()
    this.trailB = this.createTrailTarget()
    this.trailRead = this.trailA
    this.trailWrite = this.trailB

    this.environmentMaterial = new ShaderMaterial({
      glslVersion: GLSL3,
      vertexShader: COMPOSITE_VERTEX,
      fragmentShader: ENVIRONMENT_FRAGMENT,
      uniforms: {
        uResolution: { value: new Vector2(1, 1) },
        uTime: { value: 0 },
        uAmbient: { value: 0 },
        uFlash: { value: 0 },
        uStage: { value: 0 },
        uInk: { value: new Color(PALETTE.ink) },
        uCharcoal: { value: new Color(PALETTE.charcoal) },
        uAmber: { value: new Color(PALETTE.amber) },
        uEmber: { value: new Color(PALETTE.ember) },
        uIvory: { value: new Color(PALETTE.ivory) },
        uLights: { value: this.lightUniforms },
        uShadows: { value: this.shadowUniforms },
        uImpact: { value: new Vector2(0.5, 0.5) },
      },
      depthTest: false,
      depthWrite: false,
      blending: NoBlending,
      toneMapped: false,
    })
    this.environmentQuad = new FullScreenQuad(this.environmentMaterial)

    this.compositeMaterial = new ShaderMaterial({
      glslVersion: GLSL3,
      vertexShader: COMPOSITE_VERTEX,
      fragmentShader: COMPOSITE_FRAGMENT,
      uniforms: {
        tBeauty: { value: this.beautyTarget.texture },
        tBloom: { value: this.bloomResult.texture },
        tTrail: { value: this.trailRead.texture },
        uResolution: { value: new Vector2(1, 1) },
        uTime: { value: 0 },
        uExposure: { value: 0.86 },
        uBloomStrength: { value: 0.7 },
        uTrailStrength: { value: 0 },
        uSoftFocus: { value: 1 },
        uStage: { value: 0 },
        uDebugMode: { value: 0 },
        uFlash: { value: 0 },
        uHeat: { value: this.heatUniforms },
        uImpact: { value: new Vector4(0.5, 0.5, 0, 0) },
        uPortal: { value: new Vector4(0.5, 0.5, 0.004, 0) },
        uPortalTime: { value: 0 },
        uInk: { value: new Color(PALETTE.ink) },
        uIvory: { value: new Color(PALETTE.ivory) },
        uAmber: { value: new Color(PALETTE.amber) },
        uEmber: { value: new Color(PALETTE.ember) },
        uVermilion: { value: new Color(PALETTE.vermilion) },
        uHot: { value: new Color(PALETTE.hot) },
      },
      depthTest: false,
      depthWrite: false,
      blending: NoBlending,
      transparent: false,
      toneMapped: false,
    })
    this.compositeQuad = new FullScreenQuad(this.compositeMaterial)

    this.trailFadeMaterial = new ShaderMaterial({
      glslVersion: GLSL3,
      vertexShader: COMPOSITE_VERTEX,
      fragmentShader: TRAIL_FADE_FRAGMENT,
      uniforms: {
        tPrev: { value: null },
        uTexel: { value: new Vector2(1, 1) },
        uDecay: { value: 0.86 },
      },
      depthTest: false,
      depthWrite: false,
      blending: NoBlending,
      toneMapped: false,
    })
    this.trailFadeQuad = new FullScreenQuad(this.trailFadeMaterial)

    const composerTarget = new WebGLRenderTarget(1, 1, {
      type: HalfFloatType,
      minFilter: LinearFilter,
      magFilter: LinearFilter,
      depthBuffer: false,
      stencilBuffer: false,
    })
    this.bloomComposer = new EffectComposer(this.renderer, composerTarget)
    this.bloomComposer.addPass(
      new EmissiveLayerPass(this.emissiveScene, this.camera, GLOW_LAYER),
    )
    this.bloomPass = new UnrealBloomPass(new Vector2(1, 1), 0.5, 0.3, 0.86)
    this.bloomComposer.addPass(this.bloomPass)
    this.bloomCopyPass = new CopyToTargetPass(this.bloomResult)
    this.bloomComposer.addPass(this.bloomCopyPass)

    this.atmosphere = new Atmosphere(
      ATOM_COUNT,
      this.view.halfWidth,
      this.view.halfHeight,
    )
    this.scene.add(this.atmosphere.points)

    this.sparks = new ImpactSparks(120)
    this.sparks.points.layers.enable(GLOW_LAYER)
    this.sparks.glow.layers.enable(GLOW_LAYER)
    this.scene.add(this.sparks.points)
    this.emissiveScene.add(this.sparks.glow)

    this.core = new ImpactCore()
    this.core.mesh.layers.enable(GLOW_LAYER)
    this.core.glow.layers.enable(GLOW_LAYER)
    this.core.glow.layers.enable(TRAIL_LAYER)
    this.scene.add(this.core.mesh)
    this.emissiveScene.add(this.core.glow)

    this.core.setOrigin(this.frameOrigin)
    this.sparks.setOrigin(this.frameOrigin)

    this.buildGlyphRigs()
    this.applyQuality(0)
    this.applyState(0)
    this.bindEvents()
    this.audio.onUnlock = () => {
      options.host.classList.add('audio-ready')
      options.host.parentElement?.classList.add('audio-ready')
    }
    this.audio.arm()
    this.render()
    this.canvas.classList.add('is-ready')
  }

  private createTrailTarget() {
    return new WebGLRenderTarget(1, 1, {
      type: HalfFloatType,
      minFilter: LinearFilter,
      magFilter: LinearFilter,
      depthBuffer: false,
      stencilBuffer: false,
    })
  }

  /**
   * Camera, frame origin and wordmark scale. Safe to run before the GPU
   * resources exist (the constructor needs the view for the opening pose).
   */
  private updateView() {
    const width = Math.max(window.innerWidth, 320)
    const height = Math.max(window.innerHeight, 320)
    const aspect = width / height

    this.camera.aspect = aspect
    this.camera.fov = aspect < 0.92 ? 34 : 32
    this.camera.updateProjectionMatrix()

    const halfHeight = Math.tan((this.camera.fov * DEG) / 2) * CAMERA_Z
    const halfWidth = halfHeight * aspect
    this.view.halfWidth = halfWidth
    this.view.halfHeight = halfHeight

    const rect =
      this.options.appFrame?.getBoundingClientRect() ?? {
        left: 0,
        top: 0,
        width,
        height,
      }
    const centreX = (rect.left + rect.width / 2) / width
    const centreY = (rect.top + rect.height / 2) / height
    this.portalUv.set(clamp(centreX, 0.05, 0.95), clamp(1 - centreY, 0.05, 0.95))

    const ndcX = this.portalUv.x * 2 - 1
    const ndcY = (1 - this.portalUv.y) * 2 - 1
    this.frameOrigin.set(ndcX * halfWidth, ndcY * halfHeight, 0)
    this.view.origin.copy(this.frameOrigin)

    const wordmarkWidth = WORDMARK_METRICS.width / WORDMARK_METRICS.unitsPerEm
    const wordmarkHeight = WORDMARK_METRICS.height / WORDMARK_METRICS.unitsPerEm
    // Toys, not monuments: 38% of the stage width, with headroom to hop.
    this.emWorld = Math.min(
      (0.38 * halfWidth * 2) / wordmarkWidth,
      (0.28 * halfHeight * 2) / wordmarkHeight,
    )
    this.maxPortalRadius = Math.hypot(aspect, 1) * 0.95 + 0.08

    this.camera.position.set(0, 0, CAMERA_Z)
    this.camera.lookAt(0, 0, 0)
    this.camera.updateMatrixWorld()
    this.camera.matrixWorldInverse.copy(this.camera.matrixWorld).invert()
  }

  /** View geometry plus the portal uniforms that depend on it. */
  private computeFrame() {
    this.updateView()
    this.environmentMaterial.uniforms.uImpact.value.copy(this.portalUv)
    this.compositeMaterial.uniforms.uPortal.value.set(
      this.portalUv.x,
      this.portalUv.y,
      this.state.portal * this.maxPortalRadius,
      this.state.rim,
    )
  }

  private buildGlyphRigs() {
    const unit = this.emWorld / WORDMARK_METRICS.unitsPerEm

    this.assets.forEach((asset, index) => {
      const uniforms = createGlyphUniforms(asset, index)
      const beautyMaterial = createGlyphMaterial(uniforms, 'beauty')
      const glowMaterial = createGlyphMaterial(uniforms, 'glow', 1.2)

      const mesh = new Mesh(asset.geometry, beautyMaterial)
      mesh.frustumCulled = false
      mesh.renderOrder = 1
      this.scene.add(mesh)

      const glow = new Mesh(asset.geometry, glowMaterial)
      glow.frustumCulled = false
      glow.renderOrder = 1
      glow.layers.enable(GLOW_LAYER)
      glow.layers.enable(TRAIL_LAYER)
      this.emissiveScene.add(glow)

      const fragmentCloud = createGlyphFragmentCloud(asset, uniforms, this.quality.dpr)
      mesh.add(fragmentCloud.beauty)
      glow.add(fragmentCloud.glow)

      const landing = hopEnd(asset.key, this.view, new Vector3())
      const convergence = buildPathTable(
        buildConvergenceCurve(landing, this.view, asset.key),
        72,
      )

      const rotation = HOME_ROTATION[asset.key]
      const homeQuaternion = new Quaternion().setFromEuler(
        new Euler(rotation[0], rotation[1], rotation[2], 'YXZ'),
      )

      const rig: GlyphRig = {
        asset,
        uniforms,
        mesh,
        glow,
        fragmentCloud,
        beautyMaterial,
        glowMaterial,
        home: new Vector3(
          this.frameOrigin.x + asset.offset.x * unit,
          this.frameOrigin.y + asset.offset.y * unit,
          this.frameOrigin.z + HOME_DEPTH[asset.key],
        ),
        homeQuaternion,
        convergence,
        alongScale: Math.max(0.05, (asset.width / WORDMARK_METRICS.unitsPerEm) * this.emWorld * 0.5),
        tangent: new Vector3(),
        visible: true,
      }

      uniforms.uAlongScale.value = rig.alongScale
      mesh.position.copy(rig.home)
      glow.position.copy(rig.home)
      mesh.quaternion.copy(homeQuaternion)
      glow.quaternion.copy(homeQuaternion)
      mesh.scale.setScalar(unit)
      glow.scale.setScalar(unit)

      this.rigs.push(rig)
    })
  }

  private restageRigs() {
    const unit = this.emWorld / WORDMARK_METRICS.unitsPerEm

    for (const rig of this.rigs) {
      rig.home.set(
        this.frameOrigin.x + rig.asset.offset.x * unit,
        this.frameOrigin.y + rig.asset.offset.y * unit,
        this.frameOrigin.z + HOME_DEPTH[rig.asset.key],
      )
      rig.alongScale = Math.max(
        0.05,
        (rig.asset.width / WORDMARK_METRICS.unitsPerEm) * this.emWorld * 0.5,
      )
      rig.uniforms.uAlongScale.value = rig.alongScale
      const landing = hopEnd(rig.asset.key, this.view, new Vector3())
      rig.convergence = buildPathTable(
        buildConvergenceCurve(landing, this.view, rig.asset.key),
        72,
      )
    }
  }

  private bindEvents() {
    window.addEventListener('resize', this.handleResize)
    window.addEventListener('orientationchange', this.handleResize)
    document.addEventListener('visibilitychange', this.handleVisibility)
    window.addEventListener('pagehide', this.handlePageHide)
    window.addEventListener('pageshow', this.handlePageShow)
    this.canvas.addEventListener('webglcontextlost', this.handleContextLost)
    this.canvas.addEventListener('webglcontextrestored', this.handleContextRestored)
  }

  private unbindEvents() {
    window.removeEventListener('resize', this.handleResize)
    window.removeEventListener('orientationchange', this.handleResize)
    document.removeEventListener('visibilitychange', this.handleVisibility)
    window.removeEventListener('pagehide', this.handlePageHide)
    window.removeEventListener('pageshow', this.handlePageShow)
    this.canvas.removeEventListener('webglcontextlost', this.handleContextLost)
    this.canvas.removeEventListener('webglcontextrestored', this.handleContextRestored)
  }

  private handleResize = () => {
    if (this.destroyed) return
    this.computeFrame()
    this.restageRigs()
    this.resizeTargets()
    this.timeline.time(this.elapsed / 1000)
    this.core.setOrigin(this.frameOrigin)
    this.sparks.setOrigin(this.frameOrigin)
    this.applyState(this.elapsed)
    this.render()
    this.emitStats(true)
  }

  private handleVisibility = () => {
    if (this.destroyed || this.completed) return
    if (document.hidden) {
      this.stopLoop()
      return
    }
    if (!this.paused) this.startLoop()
  }

  private handlePageHide = (event: PageTransitionEvent) => {
    // A persisted pagehide means the page is going into the back/forward cache:
    // keep the scene alive so a bfcache restore can continue, not a dead overlay.
    if (event.persisted) {
      this.stopLoop()
      return
    }
    this.dispose()
  }

  private handlePageShow = (event: PageTransitionEvent) => {
    if (!event.persisted || this.destroyed || this.completed || this.paused) return
    this.lastFrame = performance.now()
    this.startLoop()
  }

  private handleContextLost = (event: Event) => {
    if (this.completed || this.destroyed) return
    event.preventDefault()
    this.stopLoop()
    this.options.onFatal('webgl-context-lost')
  }

  private handleContextRestored = () => {
    if (this.completed || this.destroyed) return
    this.stopLoop()
    this.options.onFatal('webgl-context-restored')
  }

  private resizeTargets() {
    const width = Math.max(window.innerWidth, 320)
    const height = Math.max(window.innerHeight, 320)

    this.renderer.setPixelRatio(this.quality.dpr)
    this.renderer.setSize(width, height, false)

    const drawing = this.renderer.getDrawingBufferSize(new Vector2())
    this.beautyTarget.setSize(drawing.x, drawing.y)

    this.bloomSize.set(
      Math.max(2, Math.round(drawing.x * this.quality.glow)),
      Math.max(2, Math.round(drawing.y * this.quality.glow)),
    )
    this.bloomResult.setSize(this.bloomSize.x, this.bloomSize.y)
    this.bloomComposer.setSize(this.bloomSize.x, this.bloomSize.y)
    this.bloomPass.setSize(this.bloomSize.x, this.bloomSize.y)

    this.trailSize.set(
      Math.max(2, Math.round(drawing.x * this.quality.trail)),
      Math.max(2, Math.round(drawing.y * this.quality.trail)),
    )
    this.trailA.setSize(this.trailSize.x, this.trailSize.y)
    this.trailB.setSize(this.trailSize.x, this.trailSize.y)
    this.trailFadeMaterial.uniforms.uTexel.value.set(
      1 / this.trailSize.x,
      1 / this.trailSize.y,
    )

    this.compositeMaterial.uniforms.uResolution.value.set(drawing.x, drawing.y)
    this.environmentMaterial.uniforms.uResolution.value.set(drawing.x, drawing.y)

    for (const rig of this.rigs) rig.fragmentCloud.setPixelRatio(this.quality.dpr)
    this.atmosphere.setPixelRatio(this.quality.dpr)
    this.sparks.setPixelRatio(this.quality.dpr)
  }

  private applyQuality(tier: number) {
    const table = [
      { scale: 1, glow: 0.5, trail: 0.5, particles: 1 },
      { scale: 0.86, glow: 0.43, trail: 0.45, particles: 0.8 },
      { scale: 0.74, glow: 0.36, trail: 0.36, particles: 0.55 },
      { scale: 0.64, glow: 0.3, trail: 0.3, particles: 0.35 },
    ]
    const entry = table[clamp(tier, 0, table.length - 1)]
    this.quality = {
      tier,
      scale: entry.scale,
      dpr: Math.max(0.75, Number((this.baseDpr * entry.scale).toFixed(3))),
      glow: entry.glow,
      trail: entry.trail,
      particles: entry.particles,
    }
    this.lastTierChange = this.elapsed
    this.atmosphere.setFraction(this.quality.particles)
    this.sparks.setFraction(this.quality.particles)
    this.resizeTargets()
  }

  private stopLoop() {
    if (this.raf) cancelAnimationFrame(this.raf)
    this.raf = 0
  }

  private startLoop() {
    if (this.raf || this.destroyed) return
    this.lastFrame = performance.now()
    this.raf = requestAnimationFrame(this.tick)
  }

  start() {
    if (this.destroyed) return
    this.lastFrame = performance.now()
    if (this.options.debug) {
      this.paused = true
      return
    }
    this.startLoop()
  }

  pause() {
    this.paused = true
    this.stopLoop()
    this.emitStats(true)
  }

  resume() {
    if (!this.paused || this.destroyed || this.completed) return
    this.paused = false
    this.startLoop()
  }

  seek(ms: number, preRoll = true) {
    if (this.destroyed) return
    this.paused = true
    this.stopLoop()
    this.elapsed = clamp(ms, 0, INTRO_DURATION_MS)
    this.clearTrails()

    if (preRoll) {
      // Rebuild ~280 ms of real motion so temporal trails are honest at the
      // exact requested frame instead of empty or stale.
      const start = Math.max(0, this.elapsed - 280)
      const steps = 18
      for (let i = 0; i <= steps; i += 1) {
        const time = start + ((this.elapsed - start) * i) / steps
        this.timeline.time(time / 1000)
        this.applyState(time)
        this.render()
      }
    }
    this.timeline.time(this.elapsed / 1000)
    this.applyState(this.elapsed)
    this.render()
    this.emitStats(true)
  }

  private clearTrails() {
    const previousTarget = this.renderer.getRenderTarget()
    this.renderer.setClearColor(0x000000, 0)
    for (const target of [this.trailA, this.trailB]) {
      this.renderer.setRenderTarget(target)
      this.renderer.clear()
    }
    this.renderer.setRenderTarget(previousTarget)
    this.trailRead = this.trailA
    this.trailWrite = this.trailB
  }

  private tick = (now: number) => {
    this.raf = 0
    if (this.destroyed || this.completed) return

    const dt = Math.min(120, Math.max(0, now - this.lastFrame))
    this.lastFrame = now
    if (document.hidden) {
      this.raf = requestAnimationFrame(this.tick)
      return
    }

    this.elapsed = Math.min(INTRO_DURATION_MS, this.elapsed + dt)
    this.recordFrame(dt)

    this.timeline.time(this.elapsed / 1000)
    this.applyState(this.elapsed)
    this.render()
    this.emitStats(false)

    if (!this.impactSoundPlayed && this.elapsed >= 3900) {
      this.impactSoundPlayed = true
      this.audio.impact()
    }

    if (this.elapsed >= INTRO_DURATION_MS) {
      this.completed = true
      this.stopLoop()
      this.timeline.pause()
      this.options.onComplete()
      return
    }
    this.raf = requestAnimationFrame(this.tick)
  }

  private recordFrame(dt: number) {
    this.frameSamples.push(dt)
    if (this.frameSamples.length > 40) this.frameSamples.shift()

    if (this.options.debug) return
    if (this.elapsed < 700 || this.elapsed > 5150) return
    if (this.elapsed - this.lastTierChange < 550) return

    const sorted = [...this.frameSamples].sort((a, b) => a - b)
    const median = sorted[Math.floor(sorted.length / 2)]
    if (median > 24 && this.quality.tier < 3) {
      this.applyQuality(this.quality.tier + 1)
    } else if (median < 12.5 && this.quality.tier > 0) {
      this.applyQuality(this.quality.tier - 1)
    }
  }

  private applyState(timeMs: number) {
    const time = timeMs / 1000
    const state = this.state
    const unit = this.emWorld / WORDMARK_METRICS.unitsPerEm

    // ── 1. Glyph positions + orientations (world space, deterministic) ──────
    for (let i = 0; i < this.rigs.length; i += 1) {
      const rig = this.rigs[i]
      const key = rig.asset.key
      const reveal = key === 'f' ? state.revealF : key === '3' ? state.reveal3 : state.revealI
      const ignite = key === 'f' ? state.igniteF : key === '3' ? state.ignite3 : state.igniteI
      const flight = key === 'f' ? state.flightF : key === '3' ? state.flight3 : state.flightI
      const morph = key === 'f' ? state.morphF : key === '3' ? state.morph3 : state.morphI
      const converge =
        key === 'f' ? state.convergeF : key === '3' ? state.converge3 : state.convergeI
      const dim = key === 'f' ? state.dimF : key === '3' ? state.dim3 : state.dimI

      rig.uniforms.uTime.value = time
      rig.uniforms.uReveal.value = reveal
      rig.uniforms.uIgnite.value = ignite
      rig.uniforms.uMorph.value = morph
      rig.uniforms.uDim.value = dim
      rig.uniforms.uStage.value = state.stage

      const visible = timeMs < 3990 && reveal > 0.001
      rig.visible = visible
      // A fully dimmed beauty mesh would occlude the energy core as black.
      rig.mesh.visible = visible && dim > 0.02
      rig.glow.visible = visible
      rig.fragmentCloud.beauty.visible = visible && morph > 0.001
      rig.fragmentCloud.glow.visible = visible && morph > 0.001

      const breathing = Math.sin(time * 1.04 + BREATH_PHASE[key]) * 0.0045
      const drift = Math.sin(time * 0.63 + BREATH_PHASE[key] * 1.7) * 0.003
      const side = key === 'f' ? -1 : key === 'i' ? 1 : 0

      if (!visible) {
        this.glyphPositions[i].copy(rig.home)
        rig.tangent.set(0, 0, 1)
        ;(rig.uniforms.uSquash.value as Vector2).set(1, 1)
        continue
      }

      let orientationBlend: number
      let squashX = 1
      let squashY = 1
      let scaleFactor = 1
      let hopWobble = 0

      if (timeMs < 2100) {
        // ── The letters drop in like toys, one after another ────────────────
        const birth = ARRIVAL_MS[key] / 1000
        const born = clamp((time - birth) / 0.72, 0, 1)
        const landing = easeOutBounce(born)
        const arrival = easeOutCubic(born)
        const ignitionHop = clamp((time - 1.5 - i * 0.055) / 0.4, 0, 1)
        const arc = Math.sin(Math.PI * ignitionHop)
        const takeoff = Math.exp(-Math.pow(ignitionHop / 0.13, 2))
        const contact = Math.exp(-Math.pow((1 - ignitionHop) / 0.13, 2))

        this.scratchPosition.copy(rig.home)
        this.scratchPosition.x += side * 0.045 * this.view.halfWidth * (1 - arrival)
        this.scratchPosition.y += (1 - landing) * this.view.halfHeight * 0.12
        this.scratchPosition.y += arc * this.view.halfHeight * 0.055
        this.scratchPosition.x += side * arc * this.view.halfWidth * 0.012
        this.scratchPosition.y += breathing * this.emWorld
        this.scratchPosition.x += drift * this.emWorld
        this.scratchPosition.z += (1 - born) * 0.1
        rig.tangent.set(0, 0, 0)

        const wobble =
          Math.sin(born * Math.PI * 3 + BREATH_PHASE[key]) * Math.exp(-born * 3) * 0.14
        squashY =
          1 +
          Math.sin(born * Math.PI * 3.2) * Math.exp(-born * 3.4) * 0.14 +
          arc * 0.08 -
          (takeoff + contact) * 0.12
        squashX =
          1 -
          Math.sin(born * Math.PI * 3.2) * Math.exp(-born * 3.4) * 0.08 -
          arc * 0.04 +
          (takeoff + contact) * 0.08
        scaleFactor = 0.72 + 0.28 * arrival
        orientationBlend = 0.78
        this.scratchEuler.set(side * 0.03, side * 0.06, wobble + side * arc * 0.09, 'YXZ')
        this.scratchQuaternion.setFromEuler(this.scratchEuler)
      } else if (timeMs < 3500) {
        // ── Hopscotch: each letter has its own bounce rhythm ────────────────
        const sample = sampleHopTrack(key, flight, rig.home, this.view, this.scratchHop)
        this.scratchPosition.copy(sample.position)
        this.scratchPosition.y += breathing * this.emWorld * 0.3
        rig.tangent.copy(sample.tangent)
        // Arrive upright: the tilt fades out just before the landing so the
        // wordmark reassembles cleanly instead of snapping at 3500 ms.
        orientationBlend =
          smooth(flight / 0.1) * (1 - smooth((flight - 0.9) / 0.1))
        hopWobble = Math.sin(sample.phase * Math.PI * 2) * 0.03
        squashY =
          1 + 0.11 * sample.airborne - 0.14 * (sample.land + sample.takeoff)
        squashX =
          1 - 0.055 * sample.airborne + 0.09 * (sample.land + sample.takeoff)
      } else {
        // ── The gathering: a wind-up crouch before the leap inward ───────────
        const sample = sampleTrack(rig.convergence, converge, this.scratchSample)
        this.scratchPosition.copy(sample.position)
        rig.tangent.copy(sample.tangent)
        // Lean into the leap, but never tip over like a falling sign.
        orientationBlend = smooth(converge / 0.8) * 0.5
        const crouch = Math.max(0, 1 - morph * 1.4)
        // Carry the landing compression into the first 80 ms of the gather so
        // the 3500 ms hand-off is continuous, then let the crouch take over.
        const landing = Math.max(0, 1 - converge / 0.08)
        squashY = (1 - 0.12 * state.tension * crouch) * (1 - 0.14 * landing)
        squashX = (1 + 0.08 * state.tension * crouch) * (1 + 0.09 * landing)
        // The old wind-up shrink, kept so the collision staging is unchanged.
        scaleFactor = 1 - 0.09 * state.tension
      }

      this.scratchPosition.z -= 0.05 * state.tension
      rig.mesh.position.copy(this.scratchPosition)
      rig.glow.position.copy(this.scratchPosition)
      this.glyphPositions[i].copy(this.scratchPosition)

      if (timeMs < 2100) {
        rig.mesh.quaternion.copy(rig.homeQuaternion)
        if (orientationBlend > 0.0001) {
          rig.mesh.quaternion.slerp(this.scratchQuaternion, orientationBlend)
        }
      } else {
        // Playful banking around the hop direction, never a full tumble.
        const depthBias = 1.55 + Math.abs(rig.tangent.z) * 2.1
        const yaw = clamp(Math.atan2(rig.tangent.x, depthBias) * 0.12, -0.06, 0.06)
        const pitch = clamp(Math.atan2(-rig.tangent.y, depthBias) * 0.12, -0.08, 0.08)
        const roll =
          clamp(-rig.tangent.x * 0.1, -0.06, 0.06) +
          hopWobble +
          Math.sin(time * 1.7 + BREATH_PHASE[key] * 2.2) * 0.025

        this.scratchEuler.set(pitch, yaw, roll, 'YXZ')
        this.scratchQuaternion.setFromEuler(this.scratchEuler)
        rig.mesh.quaternion.copy(rig.homeQuaternion)
        if (orientationBlend > 0.0001) {
          rig.mesh.quaternion.slerp(this.scratchQuaternion, orientationBlend)
        }
      }
      rig.glow.quaternion.copy(rig.mesh.quaternion)

      const scale = unit * scaleFactor * (1 + breathing * 0.02)
      rig.mesh.scale.setScalar(scale)
      rig.glow.scale.setScalar(scale)
      ;(rig.uniforms.uSquash.value as Vector2).set(
        clamp(squashX, 0.72, 1.28),
        clamp(squashY, 0.72, 1.28),
      )
    }

    // ── 2. Camera: parallax from the real choreography, no shake ────────────
    const entrance = smooth(timeMs / 1500)
    const flightEnvelope = smooth((timeMs - 2050) / 420)
    const settle = timeMs > 3900 ? Math.max(0, 1 - (timeMs - 3900) / 240) : 1
    const kick = state.cameraKick
    const centroidX =
      (this.glyphPositions[0].x + this.glyphPositions[1].x + this.glyphPositions[2].x) / 3
    const centroidY =
      (this.glyphPositions[0].y + this.glyphPositions[1].y + this.glyphPositions[2].y) / 3
    const camX = centroidX * 0.035 * settle
    const camY = centroidY * 0.03 * settle

    this.camera.position.set(
      camX,
      camY,
      CAMERA_Z + 0.5 * (1 - entrance) - 0.16 * flightEnvelope * settle + 0.14 * kick,
    )
    this.camera.lookAt(0, 0, 0)
    this.camera.rotateZ(0.0022 * Math.sin(time * 0.42) + kick * 0.006)
    this.camera.updateMatrixWorld()
    this.camera.matrixWorldInverse.copy(this.camera.matrixWorld).invert()

    // ── 3. Velocity uniforms, screen projection and heat fields ─────────────
    for (let i = 0; i < this.rigs.length; i += 1) {
      const rig = this.rigs[i]
      if (rig.tangent.lengthSq() > 1e-8) {
        rig.uniforms.uVelocityView.value
          .copy(rig.tangent)
          .transformDirection(this.camera.matrixWorldInverse)
      } else {
        rig.uniforms.uVelocityView.value.set(0, 0, 1)
      }
      rig.uniforms.uAlongScale.value = rig.alongScale

      const morph = rig.uniforms.uMorph.value as number
      const ignite = rig.uniforms.uIgnite.value as number
      const reveal = rig.uniforms.uReveal.value as number

      const stretch =
        rig.tangent.lengthSq() < 1e-6
          ? 0.02
          : rig.visible
            ? (this.computeStretch(i, timeMs, rig))
            : 0
      rig.uniforms.uStretch.value = stretch

      const energy =
        (ignite * 0.55 + morph * 0.85) *
        (1 - smooth((timeMs - 3950) / 220)) *
        smooth(reveal * 1.6)
      const glowEnergy =
        (ignite * 0.5 + morph * 0.7) *
        (1 - smooth((timeMs - 4020) / 300)) *
        smooth(reveal * 1.4)

      if (rig.visible) {
        this.scratchProjection.copy(this.glyphPositions[i]).project(this.camera)
        const u = clamp(this.scratchProjection.x * 0.5 + 0.5, -0.5, 1.5)
        const v = clamp(this.scratchProjection.y * 0.5 + 0.5, -0.5, 1.5)
        this.heatUniforms[i].set(u, v, energy, 0.055 + 0.1 * morph)
        this.lightUniforms[i].set(u, v, glowEnergy, 0.16 + 0.12 * morph)
        this.lightEnergies[i] = glowEnergy
      } else {
        this.heatUniforms[i].set(0.5, 0.5, 0, 0.05)
        this.lightUniforms[i].set(0.5, 0.5, 0, 0.1)
        this.lightEnergies[i] = 0
      }
    }

    // ── 4. Secondary systems ─────────────────────────────────────────────────
    const morphMax = Math.max(state.morphF, state.morph3, state.morphI)

    this.atmosphere.update(
      time,
      state.ambient,
      this.glyphPositions,
      this.lightEnergies,
      this.frameOrigin,
      state.flash * 0.8 + state.core * 0.4,
    )

    this.sparks.update(state.sparkLife)

    const coreSize = Math.max(this.view.halfHeight * 2 * (0.1 + 0.26 * state.core), 0.16)
    this.core.update(state.core, time, coreSize)

    const env = this.environmentMaterial.uniforms
    env.uTime.value = time
    env.uAmbient.value = state.ambient
    env.uFlash.value = state.flash * 0.85 + state.core * 0.35
    env.uStage.value = state.stage
    env.uImpact.value.copy(this.portalUv)

    // The paper hint has no place in the dark collision stage.
    const darkStage = state.stage > 0.5
    if (darkStage !== this.darkStageApplied) {
      this.darkStageApplied = darkStage
      this.options.host.parentElement?.classList.toggle('intro--dark', darkStage)
    }

    // Paper contact shadows: the letters stay visibly tethered to the sheet.
    const floorY = this.frameOrigin.y - this.view.halfHeight * 0.035
    for (let i = 0; i < this.rigs.length; i += 1) {
      const shadow = this.shadowUniforms[i]
      const rig = this.rigs[i]
      if (!rig.visible) {
        shadow.set(0.5, 0.5, 0, 0)
        continue
      }
      const glyph = this.glyphPositions[i]
      this.scratchProjection.set(glyph.x, floorY, 0).project(this.camera)
      const u = clamp(this.scratchProjection.x * 0.5 + 0.5, -0.5, 1.5)
      const v = clamp(this.scratchProjection.y * 0.5 + 0.5, -0.5, 1.5)
      const lift = clamp((glyph.y - floorY) / (this.view.halfHeight * 2), 0, 0.5)
      const reveal = rig.uniforms.uReveal.value as number
      const height = clamp(lift * 2.5, 0, 1)
      shadow.set(
        u,
        v,
        0.032 - 0.008 * height,
        (1 - state.stage) * reveal * (0.1 - 0.035 * height),
      )
    }

    this.trailFadeMaterial.uniforms.uDecay.value =
      state.core > 0.2 ? 0.42 : 0.76 + morphMax * 0.08

    const composite = this.compositeMaterial.uniforms
    composite.tBeauty.value = this.beautyTarget.texture
    composite.tBloom.value = this.bloomResult.texture
    composite.tTrail.value = this.trailRead.texture
    composite.uTime.value = time
    composite.uExposure.value = state.exposure
    composite.uBloomStrength.value = state.bloom * 0.3 * this.bloomScale
    composite.uTrailStrength.value = state.trail * 0.2 * this.trailScale
    composite.uSoftFocus.value = state.softFocus
    composite.uStage.value = state.stage
    composite.uFlash.value = state.flash
    composite.uHeat.value = this.heatUniforms
    composite.uImpact.value.set(
      this.portalUv.x,
      this.portalUv.y,
      state.shockAge,
      Math.pow(Math.max(0, 1 - state.shockAge), 1.8),
    )
    composite.uPortal.value.set(
      this.portalUv.x,
      this.portalUv.y,
      state.portal * this.maxPortalRadius,
      state.rim,
    )
    composite.uPortalTime.value = Math.max(0, timeMs - 3900) / 1000

    const revealing = state.portal > 0.0008
    if (revealing !== this.revealing) {
      this.revealing = revealing
      this.options.host.classList.toggle('is-revealing', revealing)
    }
  }

  private computeStretch(index: number, timeMs: number, rig: GlyphRig) {
    // The playful phase keeps the letters solid; only the final leap into the
    // collision turns them into a stream.
    if (timeMs < 3500) return 0.012
    const morph = rig.uniforms.uMorph.value as number
    // Gathering happens with solid letters. Stretching them along a diagonal
    // path would shear the stems and make the i look like it is falling over.
    if (morph < 0.01) return 0.012
    const converge =
      index === 0
        ? this.state.convergeF
        : index === 1
          ? this.state.converge3
          : this.state.convergeI
    const sample = sampleTrack(rig.convergence, converge, this.scratchSample)
    return (0.16 + sample.speed * 0.34 + converge * 0.18) * morph
  }

  private render() {
    const renderer = this.renderer

    // 1 · Beauty pass: environment + physical scene, linear HDR.
    renderer.setRenderTarget(this.beautyTarget)
    renderer.setClearColor(0x000000, 1)
    renderer.autoClear = true
    renderer.clear()
    renderer.autoClear = false
    this.environmentQuad.render(renderer)
    this.camera.layers.set(0)
    renderer.render(this.scene, this.camera)
    this.lastCalls = renderer.info.render.calls
    this.lastTriangles = renderer.info.render.triangles
    renderer.autoClear = true

    // 2 · Temporal energy trails: fade the accumulation, add this frame.
    this.trailFadeMaterial.uniforms.tPrev.value = this.trailRead.texture
    renderer.setRenderTarget(this.trailWrite)
    renderer.autoClear = false
    this.trailFadeQuad.render(renderer)
    this.camera.layers.set(TRAIL_LAYER)
    renderer.render(this.emissiveScene, this.camera)
    this.camera.layers.set(0)
    renderer.autoClear = true
    const swap = this.trailRead
    this.trailRead = this.trailWrite
    this.trailWrite = swap
    this.compositeMaterial.uniforms.tTrail.value = this.trailRead.texture

    // 3 · Selective bloom from the emissive-only layer.
    this.bloomComposer.render()

    // 4 · Composite · tone map · aperture · alpha to the real DOM.
    renderer.setRenderTarget(null)
    this.compositeQuad.render(renderer)
  }

  private emitStats(force: boolean) {
    if (!this.options.onStats) return
    const now = performance.now()
    if (!force && now - this.lastStatsAt < 220) return
    this.lastStatsAt = now

    const sorted = [...this.frameSamples].sort((a, b) => a - b)
    const median = sorted.length ? sorted[Math.floor(sorted.length / 2)] : 0
    if (median > 0) this.lastFps = Math.round(1000 / Math.max(1, median))

    const drawing = this.renderer.getDrawingBufferSize(new Vector2())
    this.options.onStats({
      timeMs: Math.round(this.elapsed),
      phase: phaseAt(this.elapsed),
      fps: this.lastFps,
      frameMs: Number(median.toFixed(1)),
      quality: { ...this.quality },
      bloomSize: `${this.bloomSize.x}×${this.bloomSize.y}`,
      trailSize: `${this.trailSize.x}×${this.trailSize.y}`,
      bufferSize: `${drawing.x}×${drawing.y}`,
      drawCalls: this.lastCalls,
      triangles: this.lastTriangles,
      gpu: this.gpu,
      webgl: this.webglVersion,
      paused: this.paused,
    })
  }

  dispose() {
    if (this.destroyed) return
    this.destroyed = true
    this.stopLoop()
    this.unbindEvents()
    this.audio.dispose()
    this.timeline.kill()

    for (const rig of this.rigs) {
      rig.asset.geometry.dispose()
      rig.beautyMaterial.dispose()
      rig.glowMaterial.dispose()
      rig.fragmentCloud.geometry.dispose()
      rig.fragmentCloud.material.dispose()
    }
    this.rigs.length = 0

    this.atmosphere.dispose()
    this.sparks.dispose()
    this.core.dispose()

    this.environmentMaterial.dispose()
    this.environmentQuad.dispose()
    this.compositeMaterial.dispose()
    this.compositeQuad.dispose()
    this.trailFadeMaterial.dispose()
    this.trailFadeQuad.dispose()

    this.beautyTarget.dispose()
    this.trailA.dispose()
    this.trailB.dispose()
    this.bloomResult.dispose()
    this.bloomComposer.dispose()
    this.bloomPass.dispose()
    this.bloomCopyPass.dispose()

    this.renderer.dispose()
    this.renderer.renderLists.dispose()
    this.renderer.getContext().getExtension('WEBGL_lose_context')?.loseContext()
    this.canvas.remove()
    this.options.host.classList.remove('is-revealing')
  }

  /** Development-only: A/B the bloom chain without reloading. */
  setBloom(scale: number) {
    this.bloomScale = Math.max(0, Math.min(2, scale))
    this.bloomPass.strength = 0.5 * this.bloomScale
  }

  setDebugMode(mode: number) {
    this.compositeMaterial.uniforms.uDebugMode.value = mode
    this.render()
  }

  setTrail(scale: number) {
    this.trailScale = Math.max(0, Math.min(2, scale))
  }

  /** Development-only introspection used by the inspector and its harness. */
  debugSnapshot() {
    const project = (position: Vector3) => {
      const ndc = position.clone().project(this.camera)
      return {
        x: Math.round(((ndc.x + 1) / 2) * window.innerWidth),
        y: Math.round(((1 - ndc.y) / 2) * window.innerHeight),
      }
    }
    const { _gsap: _ignored, ...state } = this.state as typeof this.state & {
      _gsap?: unknown
    }
    return {
      state,
      emWorld: this.emWorld,
      view: { ...this.view, origin: this.view.origin.toArray() },
      frameOrigin: this.frameOrigin.toArray(),
      portalUv: this.portalUv.toArray(),
      camera: { z: this.camera.position.z, fov: this.camera.fov, aspect: this.camera.aspect },
      composite: {
        portal: this.compositeMaterial.uniforms.uPortal.value.toArray(),
        impact: this.compositeMaterial.uniforms.uImpact.value.toArray(),
        flash: this.compositeMaterial.uniforms.uFlash.value,
        trail: this.compositeMaterial.uniforms.uTrailStrength.value,
      },
      rigs: this.rigs.map((rig) => ({
        key: rig.asset.key,
        home: rig.home.toArray(),
        position: rig.mesh.position.toArray(),
        screen: project(rig.mesh.position),
        offset: rig.asset.offset,
        width: rig.asset.width,
        scale: rig.mesh.scale.x,
        visible: rig.mesh.visible,
        u: {
          ignite: rig.uniforms.uIgnite.value,
          dim: rig.uniforms.uDim.value,
          reveal: rig.uniforms.uReveal.value,
          morph: rig.uniforms.uMorph.value,
        },
        rotation: [rig.mesh.rotation.x, rig.mesh.rotation.y, rig.mesh.rotation.z] as const,
      })),
    }
  }

  get isPaused() {
    return this.paused
  }

  get isComplete() {
    return this.completed
  }
}

export function isWebGL2Available(): boolean {
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2')
    const available = Boolean(gl)
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    return available
  } catch {
    return false
  }
}
