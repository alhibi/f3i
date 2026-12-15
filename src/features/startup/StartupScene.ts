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
  ARRIVAL_DROP,
  ARRIVAL_DURATION_MS,
  ARRIVAL_MS,
  ARRIVAL_SETTLE,
  BREATH_PHASE,
  FLIGHT_DELAY_MS,
  HOP_TRACKS,
  HOME_DEPTH,
  HOME_ROTATION,
  IGNITE_DELAY_MS,
  IGNITE_HOP_MS,
  IGNITE_LAND,
  IGNITE_LIFT,
  arrivalLift,
  buildConvergenceCurve,
  buildPathTable,
  hopLandingTime,
  sampleArrival,
  sampleHopTrack,
  sampleIgnition,
  sampleTrack,
  type ArrivalSample,
  type HopSample,
  type IgnitionSample,
  type PathTable,
  type TrackSample,
  type ViewFrame,
} from './choreography'
import {
  BEAT_MS,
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
/** Life of one paper pressure ripple, in milliseconds. */
const RIPPLE_MS = 420
/** When the quiet tagline under the rule starts to appear. */
const TAGLINE_IN_MS = 600

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))
const smooth = (value: number) => {
  const t = clamp(value, 0, 1)
  return t * t * (3 - 2 * t)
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
  /** Contact-shadow width in screen-height units for this glyph. */
  shadowWidth: number
  visible: boolean
}

type RippleEvent = {
  /** Time of the contact, in milliseconds from the top of the intro. */
  time: number
  /** Relative strength of the contact. */
  weight: number
  /** 0 = first hop landing spot, 1 = second hop landing (home), -1 = home. */
  hop: number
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
  /** Wordmark half extents in height-normalized screen units, plus the rule. */
  private wordHalfWidth = 0.2
  private wordHalfHeight = 0.06
  /** Paper floor (world y) where contact shadows and ripples are projected. */
  private floorY = 0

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
  private titleApplied = false
  private gatherApplied = false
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
  private readonly scratchArrival: ArrivalSample = {
    airborne: 0,
    drop: 0,
    progress: 0,
    bounce: 0,
    contact: 0,
    rebound: 0,
  }
  private readonly scratchIgnition: IgnitionSample = {
    progress: 0,
    crouch: 0,
    arc: 0,
    contact: 0,
  }
  private readonly scratchHop: HopSample = {
    position: new Vector3(),
    tangent: new Vector3(),
    airborne: 0,
    land: 0,
    takeoff: 0,
    phase: 0,
  }
  private readonly shadowUniforms = [new Vector4(), new Vector4(), new Vector4()]
  private readonly rippleUniforms = [new Vector4(), new Vector4(), new Vector4()]
  private readonly rippleEvents: RippleEvent[][] = [[], [], []]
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
        uRipples: { value: this.rippleUniforms },
        uOrigin: { value: new Vector2(0.5, 0.5) },
        uWord: { value: new Vector4(0.2, 0.06, 0, 0) },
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
    // Bold enough to hold the title card, with headroom for three hop lanes.
    this.emWorld = Math.min(
      (0.42 * halfWidth * 2) / wordmarkWidth,
      (0.3 * halfHeight * 2) / wordmarkHeight,
    )
    // Radius needed to cover the farthest viewport corner, with a small margin
    // for the organic edge. Keeping this exact makes the aperture open across
    // the whole beat instead of reaching the corners halfway through.
    this.maxPortalRadius = Math.hypot(aspect, 1) * 0.5 * 1.02 + 0.04
    // Screen-height units: p spans 1 across the viewport height.
    const viewHeightWorld = halfHeight * 2
    this.wordHalfWidth = (wordmarkWidth * this.emWorld) / (viewHeightWorld * 2)
    this.wordHalfHeight = (wordmarkHeight * this.emWorld) / (viewHeightWorld * 2)
    // The contact floor sits just below the wordmark baseline.
    this.floorY = this.frameOrigin.y - (wordmarkHeight * this.emWorld) / 2 - 0.012

    this.camera.position.set(0, 0, CAMERA_Z)
    this.camera.lookAt(0, 0, 0)
    this.camera.updateMatrixWorld()
    this.camera.matrixWorldInverse.copy(this.camera.matrixWorld).invert()
  }

  /** View geometry plus the portal uniforms that depend on it. */
  private computeFrame() {
    this.updateView()
    this.environmentMaterial.uniforms.uOrigin.value.copy(this.portalUv)
    this.environmentMaterial.uniforms.uWord.value.set(
      this.wordHalfWidth,
      this.wordHalfHeight,
      this.state.rule,
      0,
    )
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

      const home = new Vector3(
        this.frameOrigin.x + asset.offset.x * unit,
        this.frameOrigin.y + asset.offset.y * unit,
        this.frameOrigin.z + HOME_DEPTH[asset.key],
      )
      const convergence = buildPathTable(
        buildConvergenceCurve(home, this.view, asset.key),
        72,
      )

      const rotation = HOME_ROTATION[asset.key]
      const homeQuaternion = new Quaternion().setFromEuler(
        new Euler(rotation[0], rotation[1], rotation[2], 'YXZ'),
      )
      const glyphWorldWidth = (asset.width / WORDMARK_METRICS.unitsPerEm) * this.emWorld
      const flightStart = BEAT_MS.flight + FLIGHT_DELAY_MS[asset.key]
      const rig: GlyphRig = {
        asset,
        uniforms,
        mesh,
        glow,
        fragmentCloud,
        beautyMaterial,
        glowMaterial,
        home,
        homeQuaternion,
        convergence,
        alongScale: Math.max(0.05, glyphWorldWidth * 0.5),
        tangent: new Vector3(),
        shadowWidth: Math.max(0.014, (glyphWorldWidth / (4 * this.view.halfHeight)) * 0.95),
        visible: true,
      }
      this.rippleEvents[index] = [
        {
          time: ARRIVAL_MS[asset.key] + ARRIVAL_DROP * ARRIVAL_DURATION_MS,
          weight: 0.9,
          hop: -1,
        },
        {
          time: ARRIVAL_MS[asset.key] + ARRIVAL_SETTLE * ARRIVAL_DURATION_MS,
          weight: 0.4,
          hop: -1,
        },
        {
          time: BEAT_MS.ignite + IGNITE_DELAY_MS[asset.key] + IGNITE_LAND * IGNITE_HOP_MS,
          weight: 0.8,
          hop: -1,
        },
        { time: hopLandingTime(asset.key, flightStart, 0), weight: 0.55, hop: 0 },
        { time: hopLandingTime(asset.key, flightStart, 1), weight: 0.55, hop: 1 },
      ]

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
      const glyphWorldWidth = (rig.asset.width / WORDMARK_METRICS.unitsPerEm) * this.emWorld
      rig.alongScale = Math.max(0.05, glyphWorldWidth * 0.5)
      rig.uniforms.uAlongScale.value = rig.alongScale
      rig.shadowWidth = Math.max(0.014, (glyphWorldWidth / (4 * this.view.halfHeight)) * 0.95)
      rig.convergence = buildPathTable(
        buildConvergenceCurve(rig.home, this.view, rig.asset.key),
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
    // Replaying the collision in the inspector must replay its sound too.
    this.impactSoundPlayed = false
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

    if (!this.impactSoundPlayed && this.elapsed >= BEAT_MS.impact) {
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
    if (this.elapsed < 650 || this.elapsed > INTRO_DURATION_MS - 250) return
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

      // A glyph exists from its arrival until the collision clears the streams.
      const visible = timeMs >= ARRIVAL_MS[key] && timeMs < BEAT_MS.impact + 60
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
        rig.uniforms.uDotLift.value = 0
        continue
      }

      let orientationBlend = 0
      let squashX = 1
      let squashY = 1
      let scaleFactor = 1
      let dotLift = 0

      if (timeMs < BEAT_MS.flight) {
        // ── Arrival (0–1150) and ignition (1150–1800) ───────────────────────
        // Each letter falls as a whole, crisp shape, lands once with weight,
        // rebounds a little, and settles. A coordinated hop in place follows.
        const arrival = sampleArrival(timeMs, key, this.scratchArrival)
        const ignition = sampleIgnition(timeMs, BEAT_MS.ignite, key, this.scratchIgnition)
        const fall = 1 - smooth(arrival.drop)
        const fallBow = Math.sin(Math.PI * arrival.drop)

        this.scratchPosition.copy(rig.home)
        this.scratchPosition.x += side * 0.035 * this.view.halfWidth * fall
        this.scratchPosition.x += side * 0.01 * this.view.halfWidth * ignition.arc
        this.scratchPosition.y += arrivalLift(arrival) * this.view.halfHeight
        this.scratchPosition.y +=
          (ignition.arc * IGNITE_LIFT[key] - ignition.crouch * 0.007) * this.view.halfHeight
        this.scratchPosition.z -= 0.16 * fall
        this.scratchPosition.z += 0.04 * ignition.arc
        this.scratchPosition.y += breathing * this.emWorld * 0.7
        this.scratchPosition.x += drift * this.emWorld * 0.7
        rig.tangent.set(0, 0, 1)

        squashY =
          1 -
          0.15 * arrival.contact -
          0.055 * arrival.rebound +
          0.035 * arrival.bounce -
          0.07 * ignition.crouch +
          0.05 * ignition.arc -
          0.11 * ignition.contact
        squashX =
          1 +
          0.105 * arrival.contact +
          0.04 * arrival.rebound -
          0.02 * arrival.bounce +
          0.05 * ignition.crouch -
          0.028 * ignition.arc +
          0.078 * ignition.contact
        // Keep the glyph's resting size: it reads as a solid piece of type.
        scaleFactor = 1

        const arrivalRoll = side * (0.085 * fall + 0.03 * arrival.bounce)
        const fallPitch = -0.045 * fall + 0.03 * fallBow
        const roll = arrivalRoll + side * (0.045 * ignition.arc - 0.02 * ignition.crouch)
        const pitch = fallPitch - 0.022 * ignition.arc + 0.015 * ignition.crouch
        const yaw = -side * 0.02 * fall + side * 0.018 * ignition.arc
        orientationBlend = clamp(
          fall + 0.35 * arrival.bounce + 0.9 * ignition.arc + 0.3 * ignition.crouch,
          0,
          1,
        )
        this.scratchEuler.set(pitch, yaw, roll, 'YXZ')
        this.scratchQuaternion.setFromEuler(this.scratchEuler)

        // The cut dot lags behind the stem: it hops a beat after the landing
        // and again at the top of the ignition hop.
        const arrivalDot =
          arrival.progress > ARRIVAL_DROP
            ? Math.sin(Math.PI * clamp((arrival.progress - ARRIVAL_DROP) / 0.36, 0, 1))
            : 0
        dotLift =
          0.14 * arrivalDot +
          0.095 * ignition.arc +
          0.05 * ignition.crouch +
          0.03 * ignition.contact
      } else if (timeMs < BEAT_MS.gather) {
        // ── Hopscotch: each letter bounces in its own lane ──────────────────
        const sample = sampleHopTrack(key, flight, rig.home, this.view, this.scratchHop)
        this.scratchPosition.copy(sample.position)
        this.scratchPosition.y += breathing * this.emWorld * 0.25
        rig.tangent.copy(sample.tangent)
        squashY = 1 + 0.085 * sample.airborne - 0.135 * (sample.land + sample.takeoff)
        squashX = 1 - 0.045 * sample.airborne + 0.095 * (sample.land + sample.takeoff)
        // Bank into the direction of travel and come back upright for landing.
        const depthBias = 1.55 + Math.abs(rig.tangent.z) * 2.1
        const yaw = clamp(Math.atan2(rig.tangent.x, depthBias) * 0.1, -0.05, 0.05)
        const pitch = clamp(Math.atan2(-rig.tangent.y, depthBias) * 0.1, -0.065, 0.065)
        const roll = clamp(-rig.tangent.x * 0.085, -0.055, 0.055)
        this.scratchEuler.set(pitch, yaw, roll, 'YXZ')
        this.scratchQuaternion.setFromEuler(this.scratchEuler)
        orientationBlend = clamp(sample.airborne * 1.05, 0, 1)
        dotLift = 0.11 * sample.airborne + 0.04 * sample.land
      } else {
        // ── Gathering: a short inhale, then a clean accelerating leap inward ─
        const local = (timeMs - BEAT_MS.gather) / 1000
        const inhale = Math.sin(Math.PI * clamp(local / 0.11, 0, 1))
        const launch = Math.sin(Math.PI * clamp((local - 0.08) / 0.1, 0, 1))
        const sample = sampleTrack(rig.convergence, converge, this.scratchSample)
        this.scratchPosition.copy(sample.position)
        rig.tangent.copy(sample.tangent)

        squashY = 1 - 0.1 * inhale + 0.04 * launch - 0.015 * smooth(converge)
        squashX = 1 + 0.07 * inhale - 0.018 * launch + 0.008 * smooth(converge)
        // Each letter draws in a little as it gathers, so the three meet as a
        // tight kernel of light instead of piling up at full size.
        scaleFactor = 1 - 0.13 * smooth(converge)

        const lean = smooth(converge / 0.6)
        const yaw = clamp(Math.atan2(rig.tangent.x, 1.6) * 0.06 * lean, -0.04, 0.04)
        const pitch = clamp(Math.atan2(-rig.tangent.y, 1.6) * 0.06 * lean, -0.045, 0.045)
        const roll = clamp(-rig.tangent.x * 0.05 * lean, -0.04, 0.04)
        this.scratchEuler.set(pitch, yaw, roll, 'YXZ')
        this.scratchQuaternion.setFromEuler(this.scratchEuler)
        orientationBlend = lean * 0.6
        // The cut dot falls back into the stem just before the body turns to light.
        dotLift = 0.07 * inhale + 0.08 * launch * (1 - smooth(morph / 0.55))
        this.scratchPosition.z += 0.03 * inhale - 0.02 * smooth(converge)
      }

      rig.mesh.position.copy(this.scratchPosition)
      rig.glow.position.copy(this.scratchPosition)
      this.glyphPositions[i].copy(this.scratchPosition)

      rig.mesh.quaternion.copy(rig.homeQuaternion)
      if (orientationBlend > 0.0001) {
        rig.mesh.quaternion.slerp(this.scratchQuaternion, clamp(orientationBlend, 0, 1))
      }
      rig.glow.quaternion.copy(rig.mesh.quaternion)

      const scale = unit * scaleFactor * (1 + breathing * 0.02)
      rig.mesh.scale.setScalar(scale)
      rig.glow.scale.setScalar(scale)
      ;(rig.uniforms.uSquash.value as Vector2).set(
        clamp(squashX, 0.72, 1.28),
        clamp(squashY, 0.72, 1.28),
      )
      rig.uniforms.uDotLift.value = dotLift
    }

    // ── 2. Camera: steady paper, a slow push-in for the flight, one kick ────
    const flightEnvelope = smooth((timeMs - BEAT_MS.flight + 180) / 420)
    const settle =
      timeMs > BEAT_MS.impact ? Math.max(0, 1 - (timeMs - BEAT_MS.impact) / 240) : 1
    const kick = state.cameraKick
    const centroidX =
      (this.glyphPositions[0].x + this.glyphPositions[1].x + this.glyphPositions[2].x) / 3
    const centroidY =
      (this.glyphPositions[0].y + this.glyphPositions[1].y + this.glyphPositions[2].y) / 3
    const camX = centroidX * 0.03 * settle
    const camY = centroidY * 0.025 * settle

    this.camera.position.set(
      camX,
      camY,
      CAMERA_Z - 0.09 * flightEnvelope * settle + 0.08 * kick,
    )
    this.camera.lookAt(0, 0, 0)
    this.camera.rotateZ(kick * 0.004)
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

      // Heat refraction belongs to the dark stage only: on paper it would smear
      // the printed edges. The paper halo still follows the light spill.
      // Glyph energy hands over to the collision core at the impact instant:
      // both fields are gone within ~150 ms so the stage clears instead of
      // holding a flat orange haze.
      const energy =
        (ignite * 0.4 + morph * 0.85) *
        smooth((state.stage - 0.1) / 0.7) *
        (1 - smooth((timeMs - BEAT_MS.impact - 10) / 150)) *
        smooth(reveal * 1.6)
      const glowEnergy =
        (ignite * 0.38 + morph * 0.66) *
        (1 - smooth((timeMs - BEAT_MS.impact + 10) / 180)) *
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

    const coreSize = Math.max(this.view.halfHeight * 2 * (0.055 + 0.125 * state.core), 0.1)
    this.core.update(state.core, time, coreSize)

    const env = this.environmentMaterial.uniforms
    env.uTime.value = time
    env.uAmbient.value = state.ambient
    env.uFlash.value = state.flash * 0.7 + state.core * 0.25
    env.uStage.value = state.stage
    env.uOrigin.value.copy(this.portalUv)
    env.uWord.value.set(this.wordHalfWidth, this.wordHalfHeight, state.rule, 0)

    // The paper hint has no place in the dark collision stage.
    const darkStage = state.stage > 0.5
    if (darkStage !== this.darkStageApplied) {
      this.darkStageApplied = darkStage
      this.options.host.parentElement?.classList.toggle('intro--dark', darkStage)
    }

    // The tagline belongs to the settled wordmark only: it arrives with the
    // rule and leaves just before the wordmark gathers.
    const titleVisible = timeMs >= TAGLINE_IN_MS && timeMs < BEAT_MS.gather - 40
    if (titleVisible !== this.titleApplied) {
      this.titleApplied = titleVisible
      this.options.host.parentElement?.classList.toggle('intro--title', titleVisible)
    }
    const gathering = timeMs >= BEAT_MS.gather - 40
    if (gathering !== this.gatherApplied) {
      this.gatherApplied = gathering
      this.options.host.parentElement?.classList.toggle('intro--gather', gathering)
    }

    // Paper contact shadows + landing ripples: the letters stay visibly
    // tethered to the sheet, and every real landing presses it once.
    for (let i = 0; i < this.rigs.length; i += 1) {
      const shadow = this.shadowUniforms[i]
      const ripple = this.rippleUniforms[i]
      const rig = this.rigs[i]
      if (!rig.visible) {
        shadow.set(0.5, 0.5, 0.04, 0)
        ripple.set(0, 0, 1, 0)
        continue
      }
      const glyph = this.glyphPositions[i]
      this.scratchProjection.set(glyph.x, this.floorY, 0).project(this.camera)
      const su = clamp(this.scratchProjection.x * 0.5 + 0.5, -0.5, 1.5)
      const sv = clamp(this.scratchProjection.y * 0.5 + 0.5, -0.5, 1.5)
      const lift = clamp((glyph.y - this.floorY) / (this.view.halfHeight * 2), 0, 0.6)
      const reveal = clamp((rig.uniforms.uReveal.value as number) * 1.6, 0, 1)
      const height = smooth(clamp(lift / 0.26, 0, 1))
      shadow.set(
        su,
        sv,
        rig.shadowWidth * (1 - 0.3 * height),
        (1 - state.stage) * reveal * (0.2 - 0.12 * height),
      )

      // The newest contact writes its ripple; older ones have already faded.
      const events = this.rippleEvents[i]
      let active = false
      for (let e = events.length - 1; e >= 0; e -= 1) {
        const age = (timeMs - events[e].time) / RIPPLE_MS
        if (age < 0) continue
        if (age >= 1) break
        const strength =
          events[e].weight * Math.pow(1 - age, 2) * (1 - smooth(state.stage * 1.7))
        if (strength > 0.003) {
          const worldX =
            events[e].hop === 0
              ? rig.home.x + HOP_TRACKS[rig.asset.key][0].dx * this.view.halfWidth
              : rig.home.x
          this.scratchProjection.set(worldX, this.floorY, 0).project(this.camera)
          const ru = clamp(this.scratchProjection.x * 0.5 + 0.5, -0.5, 1.5)
          const rv = clamp(this.scratchProjection.y * 0.5 + 0.5, -0.5, 1.5)
          ripple.set(ru, rv, age, strength)
          active = true
        }
        break
      }
      if (!active) ripple.set(0, 0, 1, 0)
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
    composite.uPortalTime.value = Math.max(0, timeMs - BEAT_MS.impact) / 1000

    const revealing = state.portal > 0.0008
    if (revealing !== this.revealing) {
      this.revealing = revealing
      this.options.host.classList.toggle('is-revealing', revealing)
    }
  }

  private computeStretch(index: number, timeMs: number, rig: GlyphRig) {
    // The playful phase keeps the letters solid; only the final leap into the
    // collision turns them into a stream.
    if (timeMs < BEAT_MS.gather) return 0.012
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
    return (0.06 + sample.speed * 0.2 + converge * 0.1) * morph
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
    this.options.host.parentElement?.classList.remove(
      'intro--title',
      'intro--gather',
      'intro--dark',
    )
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
