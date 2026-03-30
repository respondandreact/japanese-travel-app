import { useState } from 'react'
import type { ArrangeQuestion } from '../../utils/practiceHelpers'
import FeedbackBanner from './FeedbackBanner'

interface ArrangeProps {
  question: ArrangeQuestion
  onAnswer: (correct: boolean) => void
  onAdvance: () => void
}

export default function Arrange({ question, onAnswer, onAdvance }: ArrangeProps) {
  const [bank, setBank] = useState<Array<{ token: string; idx: number }>>(
    question.scrambled.map((token, idx) => ({ token, idx })),
  )
  const [placed, setPlaced] = useState<Array<{ token: string; idx: number }>>([])
  const [submitted, setSubmitted] = useState(false)
  const [correct, setCorrect] = useState(false)

  function place(item: { token: string; idx: number }) {
    if (submitted) return
    setBank((b) => b.filter((t) => t.idx !== item.idx))
    setPlaced((p) => [...p, item])
  }

  function remove(item: { token: string; idx: number }) {
    if (submitted) return
    setPlaced((p) => p.filter((t) => t.idx !== item.idx))
    setBank((b) => [...b, item].sort((a, z) => a.idx - z.idx))
  }

  function check() {
    if (placed.length === 0 || submitted) return
    const isCorrect = placed.map((t) => t.token).join(' ') === question.correctOrder.join(' ')
    setCorrect(isCorrect)
    setSubmitted(true)
    onAnswer(isCorrect)
  }

  return (
    <div>
      {/* Prompt */}
      <div className="mb-6 rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm dark:border-gray-700 dark:bg-gray-900">
        <p className="mb-1 text-xs uppercase tracking-widest text-gray-400 dark:text-gray-500">
          Arrange the romaji in order
        </p>
        <p className="mt-3 text-2xl font-semibold text-gray-800 dark:text-gray-100">{question.phrase.english}</p>
      </div>

      {/* Answer tray */}
      <div
        className={`mb-4 min-h-14 rounded-xl border-2 p-3 flex flex-wrap gap-2 transition-colors ${
          submitted
            ? correct
              ? 'border-green-400 bg-green-50 dark:bg-green-950 dark:border-green-700'
              : 'border-red-400 bg-red-50 dark:bg-red-950 dark:border-red-700'
            : 'border-dashed border-gray-300 bg-gray-50 dark:border-gray-700 dark:bg-gray-900'
        }`}
      >
        {placed.length === 0 && !submitted && (
          <span className="text-sm text-gray-400 dark:text-gray-600 self-center">Tap words below to build the phrase…</span>
        )}
        {placed.map((item) => (
          <button
            key={item.idx}
            onClick={() => remove(item)}
            disabled={submitted}
            className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-800 hover:bg-gray-100 disabled:cursor-default transition-colors dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
          >
            {item.token}
          </button>
        ))}
      </div>

      {/* Word bank */}
      <div className="mb-4 flex flex-wrap gap-2">
        {bank.map((item) => (
          <button
            key={item.idx}
            onClick={() => place(item)}
            disabled={submitted}
            className="rounded-lg border-2 border-indigo-200 bg-indigo-50 px-3 py-1.5 text-sm font-medium text-indigo-700 hover:bg-indigo-100 disabled:opacity-40 transition-colors dark:border-indigo-800 dark:bg-indigo-950 dark:text-indigo-300 dark:hover:bg-indigo-900"
          >
            {item.token}
          </button>
        ))}
      </div>

      {!submitted && (
        <button
          onClick={check}
          disabled={placed.length === 0}
          className="w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-40 transition-colors"
        >
          Check order
        </button>
      )}

      {submitted && (
        <FeedbackBanner
          correct={correct}
          correctAnswer={question.correctOrder.join(' ')}
          label="romaji order"
          onAdvance={onAdvance}
        />
      )}
    </div>
  )
}
