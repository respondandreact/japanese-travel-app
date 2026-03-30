import { useRef, useState } from 'react'
import type { TypeQuestion } from '../../utils/practiceHelpers'
import { fuzzyMatch } from '../../utils/fuzzy'
import FeedbackBanner from './FeedbackBanner'
import SpeakerButton from '../SpeakerButton'

interface TypeRomajiProps {
  question: TypeQuestion
  onAnswer: (correct: boolean) => void
  onAdvance: () => void
}

export default function TypeRomaji({ question, onAnswer, onAdvance }: TypeRomajiProps) {
  const [value, setValue] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [correct, setCorrect] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  function submit() {
    if (!value.trim() || submitted) return
    const isCorrect = fuzzyMatch(value, question.phrase.romaji)
    setCorrect(isCorrect)
    setSubmitted(true)
    onAnswer(isCorrect)
  }

  function handleKey(e: React.KeyboardEvent) {
    if (e.key === 'Enter') submit()
  }

  return (
    <div>
      {/* Prompt */}
      <div className="mb-6 rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm dark:border-gray-700 dark:bg-gray-900">
        <p className="mb-1 text-xs uppercase tracking-widest text-gray-400 dark:text-gray-500">
          Type the romaji for…
        </p>
        <p className="mt-3 text-2xl font-semibold text-gray-800 dark:text-gray-100">{question.phrase.english}</p>
        <div className="mt-2 flex items-center justify-center gap-2">
          <p className="text-lg text-gray-600 dark:text-gray-400">{question.phrase.japanese}</p>
          <SpeakerButton text={question.phrase.japanese} compact />
        </div>
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKey}
          disabled={submitted}
          placeholder="Type romaji here…"
          autoFocus
          className={`flex-1 rounded-xl border-2 px-4 py-3 text-base outline-none transition-colors bg-white dark:bg-gray-900 ${
            submitted
              ? correct
                ? 'border-green-400 bg-green-50 text-green-800 dark:bg-green-950 dark:text-green-300'
                : 'border-red-400 bg-red-50 text-red-800 dark:bg-red-950 dark:text-red-300'
              : 'border-gray-200 focus:border-indigo-400 dark:border-gray-700 dark:text-gray-100 dark:focus:border-indigo-500'
          }`}
        />
        {!submitted && (
          <button
            onClick={submit}
            disabled={!value.trim()}
            className="rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-40 transition-colors"
          >
            Check
          </button>
        )}
      </div>

      {submitted && (
        <>
          <p className="mt-2 text-center text-xs text-gray-400 dark:text-gray-500">
            Pronunciation guide: <span className="font-mono">{question.phrase.audioPhonetic}</span>
          </p>
          <FeedbackBanner
            correct={correct}
            correctAnswer={question.phrase.romaji}
            label="romaji"
            onAdvance={onAdvance}
          />
        </>
      )}
    </div>
  )
}
