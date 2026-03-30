import { useCallback, useEffect, useRef, useState } from 'react'

export type TTSStatus = 'idle' | 'speaking' | 'unsupported' | 'no-ja-voice'

const PREFERRED_VOICES = [
  'お姉さん',
  'Kyoko',       // macOS / iOS
  'O-ren',       // older macOS
  'Otoya',       // macOS male
  'Microsoft Haruka',
  'Microsoft Ichiro',
  'Google 日本語',
  'Google Japanese',
]

function pickJapaneseVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  // 1. Exact preferred name match
  for (const name of PREFERRED_VOICES) {
    const v = voices.find((v) => v.name.includes(name))
    if (v) return v
  }
  // 2. Any ja-JP voice
  const jaJP = voices.find((v) => v.lang === 'ja-JP')
  if (jaJP) return jaJP
  // 3. Any ja-* voice
  return voices.find((v) => v.lang.startsWith('ja')) ?? null
}

interface UseTTSOptions {
  slow: boolean
}

interface UseTTSReturn {
  speak: (text: string) => void
  stop: () => void
  status: TTSStatus
  isSpeaking: boolean
}

export function useTTS({ slow }: UseTTSOptions): UseTTSReturn {
  const [status, setStatus] = useState<TTSStatus>('idle')
  const voiceRef = useRef<SpeechSynthesisVoice | null>(null)
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null)

  // Load voices — browsers fire voiceschanged asynchronously
  useEffect(() => {
    if (!('speechSynthesis' in window)) {
      setStatus('unsupported')
      return
    }

    function loadVoices() {
      const voices = window.speechSynthesis.getVoices()
      const v = pickJapaneseVoice(voices)
      voiceRef.current = v
      if (status === 'unsupported') return
      if (!v && voices.length > 0) setStatus('no-ja-voice')
    }

    loadVoices()
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices)
    return () => window.speechSynthesis.removeEventListener('voiceschanged', loadVoices)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const stop = useCallback(() => {
    window.speechSynthesis?.cancel()
    setStatus('idle')
  }, [])

  const speak = useCallback(
    (text: string) => {
      if (!('speechSynthesis' in window)) {
        setStatus('unsupported')
        return
      }

      window.speechSynthesis.cancel()

      const utter = new SpeechSynthesisUtterance(text)
      utter.lang = 'ja-JP'
      utter.rate = slow ? 0.6 : 1.0
      utter.pitch = 1.0

      if (voiceRef.current) {
        utter.voice = voiceRef.current
      }

      utter.onstart = () => setStatus('speaking')
      utter.onend = () => setStatus('idle')
      utter.onerror = () => setStatus('idle')

      utteranceRef.current = utter
      window.speechSynthesis.speak(utter)
    },
    [slow],
  )

  return {
    speak,
    stop,
    status,
    isSpeaking: status === 'speaking',
  }
}
