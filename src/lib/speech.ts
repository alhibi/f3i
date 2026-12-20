import { useCallback, useEffect, useRef, useState } from 'react'

export function speechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

/** Prefer a native de-DE voice, then any German voice. */
export function pickGermanVoice<T extends { lang: string }>(
  voices: readonly T[],
): T | undefined {
  const tag = (lang: string) => lang.replace('_', '-').toLowerCase()
  return (
    voices.find((voice) => tag(voice.lang) === 'de-de') ??
    voices.find((voice) => tag(voice.lang).startsWith('de'))
  )
}

/** A deliberate cancel or a newer utterance interrupting an old one. */
export function isCancelError(error: string): boolean {
  return error === 'canceled' || error === 'interrupted'
}

export type SpeechRate = 'normal' | 'slow'
export type SpeechRepeat = 1 | 2
export type VoiceStatus = 'unsupported' | 'unknown' | 'german' | 'no-german'

type SpeechPrefs = {
  rate: SpeechRate
  repeat: SpeechRepeat
}

const PREFS_KEY = 'f3i:speech:prefs'

function readPrefs(): SpeechPrefs {
  const fallback: SpeechPrefs = { rate: 'normal', repeat: 1 }
  try {
    const raw = localStorage.getItem(PREFS_KEY)
    if (!raw) return fallback
    const saved = JSON.parse(raw) as Partial<SpeechPrefs>
    return {
      rate: saved.rate === 'slow' ? 'slow' : 'normal',
      repeat: saved.repeat === 2 ? 2 : 1,
    }
  } catch {
    return fallback
  }
}

function writePrefs(next: SpeechPrefs) {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(next))
  } catch {
    /* private mode: the choice still applies for this page */
  }
}

let prefs: SpeechPrefs = readPrefs()

export function useSpeaker() {
  const supported = speechSupported()
  const [speaking, setSpeaking] = useState(false)
  const [voiceStatus, setVoiceStatus] = useState<VoiceStatus>(
    supported ? 'unknown' : 'unsupported',
  )
  const [voiceName, setVoiceName] = useState<string | null>(null)
  const [speechError, setSpeechError] = useState<string | null>(null)
  const [rate, setRateState] = useState<SpeechRate>(prefs.rate)
  const [repeat, setRepeatState] = useState<SpeechRepeat>(prefs.repeat)
  const runId = useRef(0)
  const cachedVoices = useRef<SpeechSynthesisVoice[]>([])

  useEffect(() => {
    if (!supported) return
    const synth = window.speechSynthesis
    // Chrome fills the voice list asynchronously; keep the latest list ready
    // so the first tap on a cold browser still gets a German voice.
    const load = () => {
      const voices = synth.getVoices()
      cachedVoices.current = voices
      const voice = pickGermanVoice(voices)
      if (voice) {
        setVoiceStatus('german')
        setVoiceName(voice.name)
      } else if (voices.length > 0) {
        setVoiceStatus('no-german')
        setVoiceName(null)
      } else {
        setVoiceStatus('unknown')
        setVoiceName(null)
      }
    }
    load()
    synth.addEventListener('voiceschanged', load)
    return () => synth.removeEventListener('voiceschanged', load)
  }, [supported])

  const stop = useCallback(() => {
    runId.current += 1
    if (supported) window.speechSynthesis.cancel()
    setSpeaking(false)
  }, [supported])

  const speak = useCallback(
    (text: string) => {
      if (!supported || !text.trim()) return
      const synth = window.speechSynthesis
      // Cancel any running utterance; its error handler ignores the cancel
      // because the run id has already moved on.
      synth.cancel()
      const id = ++runId.current
      setSpeechError(null)

      const voices = cachedVoices.current.length
        ? cachedVoices.current
        : synth.getVoices()
      const voice = pickGermanVoice(voices)
      if (voice) {
        setVoiceStatus('german')
        setVoiceName(voice.name)
      } else if (voices.length > 0) {
        setVoiceStatus('no-german')
      }

      // Read the latest preferences at call time, not from a stale closure.
      const queue = Array.from({ length: prefs.repeat }, () => text)
      let index = 0
      const speakNext = () => {
        if (runId.current !== id) return
        if (index >= queue.length) {
          setSpeaking(false)
          return
        }
        const current = queue[index]
        index += 1
        const utterance = new SpeechSynthesisUtterance(current)
        utterance.lang = 'de-DE'
        utterance.rate = prefs.rate === 'slow' ? 0.68 : 0.95
        utterance.pitch = 1
        if (voice) utterance.voice = voice
        utterance.onend = () => {
          if (runId.current !== id) return
          speakNext()
        }
        utterance.onerror = (event) => {
          if (runId.current !== id) return
          const error = 'error' in event ? event.error : ''
          if (isCancelError(error)) {
            // A deliberate cancel is not a failure.
            setSpeaking(false)
            return
          }
          setSpeaking(false)
          if (
            error === 'language-unavailable' ||
            error === 'voice-unavailable' ||
            error === 'synthesis-unavailable'
          ) {
            setVoiceStatus('no-german')
            setVoiceName(null)
          } else {
            // Any other refusal means the promised voice never arrived either.
            setVoiceStatus((status) =>
              status === 'unknown' ? 'no-german' : status,
            )
          }
          setSpeechError(error || 'unknown')
        }
        synth.speak(utterance)
      }

      setSpeaking(true)
      // Chrome can leave the engine paused after a tab switch.
      synth.resume?.()
      speakNext()
    },
    [supported],
  )

  const setRate = useCallback((next: SpeechRate) => {
    prefs = { ...prefs, rate: next }
    writePrefs(prefs)
    setRateState(next)
  }, [])

  const setRepeat = useCallback((next: SpeechRepeat) => {
    prefs = { ...prefs, repeat: next }
    writePrefs(prefs)
    setRepeatState(next)
  }, [])

  const testVoice = useCallback(() => {
    speak('Guten Tag! Ich lerne Deutsch.')
  }, [speak])

  useEffect(() => {
    return () => {
      if (supported) window.speechSynthesis.cancel()
    }
  }, [supported])

  return {
    supported,
    speaking,
    speak,
    stop,
    testVoice,
    voiceStatus,
    voiceName,
    speechError,
    rate,
    repeat,
    setRate,
    setRepeat,
  }
}

export const HAPTICS_KEY = 'f3i:arc-dial-haptics'

function hapticsAllowed(): boolean {
  try {
    return localStorage.getItem(HAPTICS_KEY) !== 'off'
  } catch {
    return true
  }
}

export function haptic(ms = 7) {
  // The dial's H key and long-press toggle turns haptics off everywhere, not
  // only inside the dial itself.
  if (!hapticsAllowed()) return
  try {
    if ('vibrate' in navigator) navigator.vibrate(ms)
  } catch {
    /* haptics are a bonus, never a requirement */
  }
}
