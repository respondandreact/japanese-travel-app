import { useEffect, useState } from 'react'

interface FeedbackBannerProps {
  correct: boolean
  correctAnswer: string
  label: string       // e.g. "romaji" or "Japanese"
  onAdvance: () => void
}

export default function FeedbackBanner({ correct, correctAnswer, label, onAdvance }: FeedbackBannerProps) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setVisible(true)
  }, [])

  return (
    <div
      className={`mt-6 rounded-2xl p-5 transition-all duration-300 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
      } ${correct
          ? 'bg-green-50 border border-green-200 dark:bg-green-950 dark:border-green-800'
          : 'bg-red-50 border border-red-200 dark:bg-red-950 dark:border-red-800'
      }`}
    >
      <div className="flex items-start gap-3">
        <span className="text-2xl">{correct ? '✓' : '✗'}</span>
        <div className="flex-1">
          <p className={`font-semibold ${correct ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'}`}>
            {correct ? 'Correct!' : 'Not quite'}
          </p>
          {!correct && (
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
              The {label} is:{' '}
              <span className="font-semibold text-gray-800 dark:text-gray-200">{correctAnswer}</span>
            </p>
          )}
        </div>
      </div>
      <button
        onClick={onAdvance}
        className={`mt-4 w-full rounded-xl py-2.5 text-sm font-semibold text-white transition-colors ${
          correct ? 'bg-green-600 hover:bg-green-700' : 'bg-gray-700 hover:bg-gray-800 dark:bg-gray-600 dark:hover:bg-gray-500'
        }`}
      >
        Next question →
      </button>
    </div>
  )
}
