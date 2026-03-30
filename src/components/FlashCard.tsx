import { useEffect, useRef, useState } from 'react'
import type { Phrase } from '../types'
import type { CardAction } from '../hooks/useFlashcards'
import { useTTSContext } from '../context/TTSContext'
import SpeakerButton from './SpeakerButton'

interface FlashCardProps {
  phrase: Phrase
  isFlipped: boolean
  onFlip: () => void
  onAct: (action: CardAction) => void
}

const SWIPE_THRESHOLD = 50

export default function FlashCard({ phrase, isFlipped, onFlip, onAct }: FlashCardProps) {
  const [exitClass, setExitClass] = useState('')
  const pointerStart = useRef<{ x: number; y: number } | null>(null)
  const isDragging = useRef(false)
  const { speak, autoPlay } = useTTSContext()

  useEffect(() => {
    if (isFlipped && autoPlay) speak(phrase.japanese)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFlipped])

  function triggerAction(action: CardAction) {
    setExitClass(action === 'knew' ? 'exit-right' : 'exit-left')
    setTimeout(() => { setExitClass(''); onAct(action) }, 340)
  }

  function onPointerDown(e: React.PointerEvent) {
    pointerStart.current = { x: e.clientX, y: e.clientY }
    isDragging.current = false
  }

  function onPointerMove(e: React.PointerEvent) {
    if (!pointerStart.current) return
    const dx = Math.abs(e.clientX - pointerStart.current.x)
    const dy = Math.abs(e.clientY - pointerStart.current.y)
    if (dx > 5 || dy > 5) isDragging.current = true
  }

  function onPointerUp(e: React.PointerEvent) {
    if (!pointerStart.current) return
    const dx = e.clientX - pointerStart.current.x
    const dy = Math.abs(e.clientY - pointerStart.current.y)
    pointerStart.current = null
    if (dy > Math.abs(dx)) { isDragging.current = false; return }
    if (Math.abs(dx) >= SWIPE_THRESHOLD) {
      if (!isFlipped) onFlip()
      triggerAction(dx > 0 ? 'knew' : 'again')
      isDragging.current = false
      return
    }
    if (!isDragging.current) onFlip()
    isDragging.current = false
  }

  const difficultyLabel = ['', 'Beginner', 'Intermediate', 'Advanced'][phrase.difficulty]
  const difficultyColor = [
    '',
    'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400',
    'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400',
    'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-400',
  ][phrase.difficulty]

  return (
    <div className="select-none">
      <div className="mb-3 flex justify-between px-1 text-xs text-stone-400 dark:text-stone-500">
        <span>← Study again</span>
        <span>Knew it →</span>
      </div>

      <div
        className={`flashcard-scene relative mx-auto h-72 w-full max-w-lg cursor-pointer ${exitClass}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        style={{ touchAction: 'pan-y' }}
      >
        <div className={`flashcard-inner relative h-full w-full ${isFlipped ? 'is-flipped' : ''}`}>

          {/* FRONT */}
          <div className="flashcard-face absolute inset-0 flex flex-col items-center justify-center
                          rounded-2xl border border-stone-200 bg-white p-8 shadow-lg
                          dark:border-gray-800 dark:bg-gray-900">
            <span className={`mb-4 rounded-full px-3 py-0.5 text-xs font-medium ${difficultyColor}`}>
              {difficultyLabel}
            </span>
            <p className="text-center text-2xl font-semibold text-stone-800 dark:text-stone-100">
              {phrase.english}
            </p>
            <p className="mt-6 text-sm text-stone-400 dark:text-stone-500">Tap to reveal</p>
          </div>

          {/* BACK */}
          <div className="flashcard-face flashcard-back absolute inset-0 flex flex-col overflow-hidden
                          rounded-2xl border border-stone-200 bg-white shadow-lg
                          dark:border-gray-800 dark:bg-gray-900">
            <div className="flex flex-1 flex-col items-center justify-center px-8 pt-6 pb-2">
              <div className="flex items-center gap-2">
                <p className="font-japanese text-3xl font-bold tracking-wide text-stone-900 dark:text-stone-50">
                  {phrase.japanese}
                </p>
                <span onPointerDown={(e) => e.stopPropagation()}>
                  <SpeakerButton text={phrase.japanese} />
                </span>
              </div>
              <p className="mb-1 text-lg font-medium text-rose-600 dark:text-rose-400">{phrase.romaji}</p>
              <p className="mb-3 font-mono text-sm text-stone-500 dark:text-stone-400">{phrase.audioPhonetic}</p>
              {phrase.notes && (
                <p className="mt-1 max-w-sm text-center text-xs leading-relaxed text-stone-400 dark:text-stone-500">
                  {phrase.notes}
                </p>
              )}
            </div>

            <div className="flex border-t border-stone-100 dark:border-gray-800">
              <button
                className="flex-1 py-4 text-sm font-semibold text-amber-600 transition-colors
                           hover:bg-amber-50 active:bg-amber-100
                           dark:text-amber-400 dark:hover:bg-amber-950"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => { e.stopPropagation(); triggerAction('again') }}
              >
                Study again
              </button>
              <div className="w-px bg-stone-100 dark:bg-gray-800" />
              <button
                className="flex-1 py-4 text-sm font-semibold text-emerald-600 transition-colors
                           hover:bg-emerald-50 active:bg-emerald-100
                           dark:text-emerald-400 dark:hover:bg-emerald-950"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => { e.stopPropagation(); triggerAction('knew') }}
              >
                I knew this
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
