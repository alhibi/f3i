/**
 * A tiny, synthesised impact for the collision at 3900 ms. No asset, no
 * network — a wooden body, a paper crackle and a quiet copper ring.
 *
 * Browsers only allow audio after a user gesture, so the context is armed
 * immediately and resumed on the first tap or key press. If the visitor never
 * interacts, the intro stays silent; the visual is never blocked on sound.
 */
export class IntroAudio {
  onUnlock: (() => void) | null = null
  private context: AudioContext | null = null
  private disposed = false

  arm() {
    if (this.context || this.disposed) return
    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!Ctor) return

    try {
      this.context = new Ctor()
    } catch {
      this.context = null
      return
    }

    window.addEventListener('pointerdown', this.unlock, { capture: true, passive: true })
    window.addEventListener('keydown', this.unlock, { capture: true })
    if (this.context.state === 'running') {
      this.onUnlock?.()
      this.detachUnlock()
    }
  }

  impact() {
    const context = this.context
    if (!context || this.disposed || context.state !== 'running') return

    const now = context.currentTime
    const master = context.createGain()
    master.gain.value = 0.52
    master.connect(context.destination)

    // Body: a soft low thump that falls away quickly.
    const thump = context.createOscillator()
    thump.type = 'sine'
    thump.frequency.setValueAtTime(118, now)
    thump.frequency.exponentialRampToValueAtTime(42, now + 0.34)
    const thumpGain = context.createGain()
    thumpGain.gain.setValueAtTime(0.0001, now)
    thumpGain.gain.exponentialRampToValueAtTime(0.3, now + 0.012)
    thumpGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.46)
    thump.connect(thumpGain)
    thumpGain.connect(master)
    thump.start(now)
    thump.stop(now + 0.5)

    // Paper: a short filtered noise crackle, not a cinematic explosion.
    const length = Math.floor(context.sampleRate * 0.24)
    const buffer = context.createBuffer(1, length, context.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < length; i += 1) {
      const decay = Math.pow(1 - i / length, 4)
      data[i] = (Math.random() * 2 - 1) * decay
    }
    const noise = context.createBufferSource()
    noise.buffer = buffer
    const noiseFilter = context.createBiquadFilter()
    noiseFilter.type = 'bandpass'
    noiseFilter.frequency.value = 1250
    noiseFilter.Q.value = 0.8
    const noiseGain = context.createGain()
    noiseGain.gain.setValueAtTime(0.12, now)
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22)
    noise.connect(noiseFilter)
    noiseFilter.connect(noiseGain)
    noiseGain.connect(master)
    noise.start(now)

    // Copper: two quiet partials that ring out under the thump.
    for (const [frequency, level] of [
      [392, 0.03],
      [587.33, 0.018],
    ] as const) {
      const ring = context.createOscillator()
      ring.type = 'sine'
      ring.frequency.value = frequency
      const ringGain = context.createGain()
      ringGain.gain.setValueAtTime(0.0001, now)
      ringGain.gain.exponentialRampToValueAtTime(level, now + 0.02)
      ringGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.72)
      ring.connect(ringGain)
      ringGain.connect(master)
      ring.start(now)
      ring.stop(now + 0.8)
    }
  }

  dispose() {
    this.disposed = true
    this.detachUnlock()
    const context = this.context
    this.context = null
    if (!context) return
    void context.close().catch(() => undefined)
  }

  private unlock = () => {
    const context = this.context
    if (!context) return
    if (context.state === 'suspended') {
      void context
        .resume()
        .then(() => {
          if (context.state !== 'running') return
          this.onUnlock?.()
          this.detachUnlock()
        })
        .catch(() => undefined)
      return
    }
    if (context.state === 'running') {
      this.onUnlock?.()
      this.detachUnlock()
    }
  }

  private detachUnlock() {
    window.removeEventListener('pointerdown', this.unlock, { capture: true })
    window.removeEventListener('keydown', this.unlock, { capture: true })
  }
}
