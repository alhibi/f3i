import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { speechSupported } from './speech'
import type { PolyglotLanguage } from './polyglotTypes'

/**
 * Speaks one translation in its own language with the best local voice the
 * browser offers. No network and no account: speechSynthesis only. The key
 * identifies the row that is speaking so the caller can light it up; a
 * fallback timer clears the highlight when a browser never fires end/error.
 */
export function useLanguageSpeech(): {
  supported: boolean
  speaking: string | null
  speak: (key: string, text: string, lang: PolyglotLanguage) => void
} {
  const [speaking, setSpeaking] = useState<string | null>(null)
  const supported = useMemo(() => speechSupported(), [])
  const runRef = useRef(0)
  const timerRef = useRef(0)

  useEffect(
    () => () => {
      runRef.current += 1
      window.clearTimeout(timerRef.current)
      if (supported) window.speechSynthesis.cancel()
    },
    [supported],
  )

  const speak = useCallback(
    (key: string, text: string, lang: PolyglotLanguage) => {
      if (!supported) return
      const synth = window.speechSynthesis
      synth.cancel()
      const run = ++runRef.current
      const normalise = (tag: string) => tag.replace('_', '-').toLowerCase()
      const wanted = normalise(lang.speechLang)
      const voices = synth.getVoices()
      const voice =
        voices.find((item) => normalise(item.lang) === wanted) ??
        voices.find((item) =>
          normalise(item.lang).startsWith(lang.htmlLang.toLowerCase()),
        )
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = lang.speechLang
      utterance.rate = 0.88
      utterance.pitch = 1
      if (voice) utterance.voice = voice
      const done = () => {
        if (runRef.current !== run) return
        window.clearTimeout(timerRef.current)
        setSpeaking(null)
      }
      utterance.onend = done
      utterance.onerror = done
      // Some browsers never fire end/error when no voice is installed; the
      // fallback timer keeps the row from staying lit forever.
      window.clearTimeout(timerRef.current)
      timerRef.current = window.setTimeout(
        done,
        Math.min(12000, 2600 + text.length * 140),
      )
      setSpeaking(key)
      synth.speak(utterance)
    },
    [supported],
  )

  return { supported, speaking, speak }
}
