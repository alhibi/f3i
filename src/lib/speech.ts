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

export function useSpeaker() {
  const supported = speechSupported()
  const [speaking, setSpeaking] = useState(false)
  const runId = useRef(0)
  const cachedVoices = useRef<SpeechSynthesisVoice[]>([])

  useEffect(() => {
    if (!supported) return
    const synth = window.speechSynthesis
    // Chrome fills the voice list asynchronously; keep the latest list ready
    // so the first tap on a cold browser still gets a German voice.
    const load = () => {
      cachedVoices.current = synth.getVoices()
    }
    load()
    synth.addEventListener('voiceschanged', load)
    return () => synth.removeEventListener('voiceschanged', load)
  }, [supported])

  const speak = useCallback(
    (text: string) => {
      if (!supported || !text.trim()) return
      const synth = window.speechSynthesis
      synth.cancel()
      const id = ++runId.current
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'de-DE'
      utterance.rate = 0.9
      utterance.pitch = 1

      const voices = cachedVoices.current.length
        ? cachedVoices.current
        : synth.getVoices()
      const voice = pickGermanVoice(voices)
      if (voice) utterance.voice = voice

      const finish = () => {
        if (runId.current === id) setSpeaking(false)
      }
      utterance.onend = finish
      utterance.onerror = finish

      setSpeaking(true)
      synth.speak(utterance)
    },
    [supported],
  )

  useEffect(() => {
    return () => {
      if (supported) window.speechSynthesis.cancel()
    }
  }, [supported])

  return { supported, speaking, speak }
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
