import { useEffect, useState } from 'react'
import type { Phrase } from '../../types'
import { useTTSContext } from '../../context/TTSContext'
import SpeakerButton from '../SpeakerButton'

interface ReviewCardProps {
  phrase: Phrase
  isNew: boolean
  onAnswer: (correct: boolean) => void
}

export default function ReviewCard({ phrase, isNew, onAnswer }: ReviewCardProps) {
  const [revealed, setRevealed] = useState(false)
  const { speak, autoPlay } = useTTSContext()

  useEffect(() => {
    if (revealed && autoPlay) speak(phrase.japanese)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [revealed])

  const difficultyColor = [
    '',
    'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400',
    'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400',
    'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-400',
  ][phrase.difficulty]
  const difficultyLabel = ['', 'Beginner', 'Intermediate', 'Advanced'][phrase.difficulty]

  return (
    <div className="flashcard-scene mx-auto w-full max-w-lg">
      <div className={`flashcard-inner relative h-80 w-full ${revealed ? 'is-flipped' : ''}`}>

        {/* FRONT */}
        <div
          className="flashcard-face absolute inset-0 flex cursor-pointer flex-col items-center
                      justify-center rounded-2xl border border-stone-200 bg-white p-8 shadow-lg
                      dark:border-gray-800 dark:bg-gray-900"
          onClick={() => !revealed && setRevealed(true)}
        >
          {isNew && (
            <span className="mb-3 rounded-full bg-indigo-100 px-3 py-0.5 text-xs font-medium
                             text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
              New card
            </span>
          )}
          <span className={`mb-4 rounded-full px-3 py-0.5 text-xs font-medium ${difficultyColor}`}>
            {difficultyLabel}
          </span>
          <p className="text-center text-2xl font-semibold text-stone-800 dark:text-stone-100">
            {phrase.english}
          </p>
          <p className="mt-6 text-sm text-stone-400 dark:text-stone-500">Tap to reveal Japanese</p>
        </div>

        {/* BACK */}
        <div className="flashcard-face flashcard-back absolute inset-0 flex flex-col overflow-hidden
                        rounded-2xl border border-stone-200 bg-white shadow-lg
                        dark:border-gray-800 dark:bg-gray-900">
          <div className="flex flex-1 flex-col items-center justify-center px-8 pt-6 pb-2">
            <div className="flex items-center gap-2">
              <p className="font-japanese text-center text-3xl font-bold tracking-wide text-stone-900 dark:text-stone-50">
                {phrase.japanese}
              </p>
              <SpeakerButton text={phrase.japanese} />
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
                         hover:bg-amber-50 dark:text-amber-400 dark:hover:bg-amber-950"
              onClick={() => onAnswer(false)}
            >
              Missed it
            </button>
            <div className="w-px bg-stone-100 dark:bg-gray-800" />
            <button
              className="flex-1 py-4 text-sm font-semibold text-emerald-600 transition-colors
                         hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950"
              onClick={() => onAnswer(true)}
            >
              Got it!
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}
