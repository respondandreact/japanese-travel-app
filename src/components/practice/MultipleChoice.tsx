import { useState } from 'react'
import type { MCQuestion } from '../../utils/practiceHelpers'
import FeedbackBanner from './FeedbackBanner'
import SpeakerButton from '../SpeakerButton'

interface MultipleChoiceProps {
  question: MCQuestion
  onAnswer: (correct: boolean) => void
  onAdvance: () => void
}

export default function MultipleChoice({ question, onAnswer, onAdvance }: MultipleChoiceProps) {
  const [selected, setSelected] = useState<string | null>(null)
  const answered = selected !== null
  const correct = selected === question.correctOption
  const isJPprompt = question.type === 'mcJP'

  function choose(option: string) {
    if (answered) return
    setSelected(option)
    onAnswer(option === question.correctOption)
  }

  return (
    <div>
      {/* Prompt card */}
      <div className="mb-6 rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm dark:border-gray-700 dark:bg-gray-900">
        <p className="mb-1 text-xs uppercase tracking-widest text-gray-400 dark:text-gray-500">
          {isJPprompt ? 'What does this mean?' : 'How do you say this in Japanese?'}
        </p>
        {isJPprompt ? (
          <>
            <div className="mt-3 flex items-center justify-center gap-2">
              <p className="text-3xl font-bold text-gray-900 dark:text-gray-50">{question.phrase.japanese}</p>
              <SpeakerButton text={question.phrase.japanese} />
            </div>
            <p className="mt-1 text-sm text-red-500">{question.phrase.romaji}</p>
          </>
        ) : (
          <p className="mt-3 text-2xl font-semibold text-gray-800 dark:text-gray-100">{question.phrase.english}</p>
        )}
      </div>

      {/* Options */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {question.options.map((option) => {
          let style = 'border-gray-200 bg-white text-gray-800 hover:border-indigo-300 hover:bg-indigo-50 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:hover:border-indigo-600 dark:hover:bg-indigo-950'
          if (answered) {
            if (option === question.correctOption) style = 'border-green-500 bg-green-50 text-green-800 dark:bg-green-950 dark:text-green-300 dark:border-green-600'
            else if (option === selected) style = 'border-red-400 bg-red-50 text-red-800 dark:bg-red-950 dark:text-red-300 dark:border-red-600'
            else style = 'border-gray-100 bg-gray-50 text-gray-400 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-600'
          }
          return (
            <button
              key={option}
              onClick={() => choose(option)}
              disabled={answered}
              className={`rounded-xl border-2 px-4 py-3 text-left text-sm font-medium transition-all duration-150 ${style}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span>{option}</span>
                {answered && !isJPprompt && option === question.correctOption && (
                  <SpeakerButton text={option} compact />
                )}
              </div>
            </button>
          )
        })}
      </div>

      {answered && (
        <FeedbackBanner
          correct={correct}
          correctAnswer={isJPprompt ? question.phrase.english : question.phrase.japanese}
          label={isJPprompt ? 'English' : 'Japanese'}
          onAdvance={onAdvance}
        />
      )}
    </div>
  )
}
