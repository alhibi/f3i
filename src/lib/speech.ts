import { useCallback, useEffect, useRef, useState } from 'react'

export function speechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

export function useSpeaker() {
  const supported = speechSupported()
  const [speaking, setSpeaking] = useState(false)
  const runId = useRef(0)

  const speak = useCallback(
    (text: string) => {
      if (!supported) return
      const synth = window.speechSynthesis
      synth.cancel()
      const id = ++runId.current
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'de-DE'
      utterance.rate = 0.9
      utterance.pitch = 1

      const voices = synth.getVoices()
      const voice =
        voices.find((v) => v.lang === 'de-DE') ??
        voices.find((v) => v.lang.startsWith('de'))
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

export function haptic(ms = 7) {
  try {
    if ('vibrate' in navigator) navigator.vibrate(ms)
  } catch {
    /* haptics are a bonus, never a requirement */
  }
}
