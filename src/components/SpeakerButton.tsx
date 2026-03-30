import { useTTSContext } from '../context/TTSContext'

interface SpeakerButtonProps {
  text: string
  className?: string
  compact?: boolean
}

export default function SpeakerButton({ text, className = '', compact = false }: SpeakerButtonProps) {
  const { speak, stop, isSpeaking, isSupported, hasJaVoice } = useTTSContext()

  if (!isSupported) return null

  if (!hasJaVoice) {
    return (
      <span
        title="Japanese voice not available in this browser"
        className={`inline-flex items-center justify-center text-stone-300 dark:text-stone-600
                    ${compact ? 'text-sm' : 'text-base'} ${className}`}
      >
        🔇
      </span>
    )
  }

  function handleClick(e: React.MouseEvent) {
    e.stopPropagation()
    isSpeaking ? stop() : speak(text)
  }

  return (
    <button
      onClick={handleClick}
      title={isSpeaking ? 'Stop' : 'Play pronunciation'}
      className={`inline-flex items-center justify-center rounded-full transition-colors
        ${compact
          ? 'h-6 w-6 text-sm text-stone-400 hover:text-indigo-500 dark:text-stone-500 dark:hover:text-indigo-400'
          : 'h-8 w-8 text-base text-stone-400 hover:bg-indigo-50 hover:text-indigo-600 dark:text-stone-500 dark:hover:bg-indigo-950 dark:hover:text-indigo-400'
        } ${className}`}
    >
      {isSpeaking ? '⏹' : '🔊'}
    </button>
  )
}
