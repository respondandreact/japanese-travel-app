import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { useTTS, type TTSStatus } from '../hooks/useTTS'

interface TTSSettings {
  slowMode: boolean
  autoPlay: boolean
}

const SETTINGS_KEY = 'tts-settings'

function loadSettings(): TTSSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY)
    return raw ? (JSON.parse(raw) as TTSSettings) : { slowMode: false, autoPlay: false }
  } catch {
    return { slowMode: false, autoPlay: false }
  }
}

function saveSettings(s: TTSSettings) {
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(s)) } catch { /* ignore */ }
}

interface TTSContextValue {
  speak: (text: string) => void
  stop: () => void
  status: TTSStatus
  isSpeaking: boolean
  slowMode: boolean
  autoPlay: boolean
  toggleSlowMode: () => void
  toggleAutoPlay: () => void
  isSupported: boolean
  hasJaVoice: boolean
}

const TTSContext = createContext<TTSContextValue | null>(null)

export function TTSProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<TTSSettings>(loadSettings)

  const { speak, stop, status } = useTTS({ slow: settings.slowMode })

  useEffect(() => saveSettings(settings), [settings])

  const toggleSlowMode = useCallback(() =>
    setSettings((s) => ({ ...s, slowMode: !s.slowMode })), [])

  const toggleAutoPlay = useCallback(() =>
    setSettings((s) => ({ ...s, autoPlay: !s.autoPlay })), [])

  const isSupported = status !== 'unsupported'
  const hasJaVoice = status !== 'unsupported' && status !== 'no-ja-voice'

  return (
    <TTSContext.Provider value={{
      speak, stop, status,
      isSpeaking: status === 'speaking',
      slowMode: settings.slowMode,
      autoPlay: settings.autoPlay,
      toggleSlowMode, toggleAutoPlay,
      isSupported, hasJaVoice,
    }}>
      {children}
    </TTSContext.Provider>
  )
}

export function useTTSContext(): TTSContextValue {
  const ctx = useContext(TTSContext)
  if (!ctx) throw new Error('useTTSContext must be used inside TTSProvider')
  return ctx
}
