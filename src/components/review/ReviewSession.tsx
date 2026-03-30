import { useState } from 'react'
import type { ReviewItem } from '../../hooks/useSRS'
import ReviewCard from './ReviewCard'
import ProgressBar from '../ProgressBar'

interface ReviewSessionProps {
  queue: ReviewItem[]
  onAnswer: (phraseId: string, correct: boolean) => void
}

export default function ReviewSession({ queue, onAnswer }: ReviewSessionProps) {
  const [index, setIndex] = useState(0)
  const [correct, setCorrect] = useState(0)
  const [incorrect, setIncorrect] = useState(0)

  const total = queue.length
  const isComplete = index >= total

  function handleAnswer(phraseId: string, isCorrect: boolean) {
    onAnswer(phraseId, isCorrect)
    if (isCorrect) setCorrect((n) => n + 1)
    else setIncorrect((n) => n + 1)
    setIndex((i) => i + 1)
  }

  if (isComplete) {
    const pct = total === 0 ? 0 : Math.round((correct / total) * 100)
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-gray-200 bg-white p-10 text-center shadow-lg">
        <div className="mb-2 text-5xl">{pct >= 80 ? '🎉' : pct >= 50 ? '📚' : '💪'}</div>
        <h3 className="mb-1 text-2xl font-bold text-gray-800">Review complete!</h3>
        <p className="mb-6 text-gray-500">You reviewed {total} cards</p>
        <div className="mb-6 flex justify-center gap-10">
          <div>
            <p className="text-3xl font-bold text-green-600">{correct}</p>
            <p className="text-sm text-gray-500">Got it</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-orange-500">{incorrect}</p>
            <p className="text-sm text-gray-500">Missed</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-gray-700">{pct}%</p>
            <p className="text-sm text-gray-500">Score</p>
          </div>
        </div>
        <p className="text-sm text-gray-400">
          Cards you missed will come back tomorrow. Cards you got are scheduled for later.
        </p>
      </div>
    )
  }

  const current = queue[index]

  return (
    <div>
      <ProgressBar
        position={index + 1}
        total={total}
        known={correct}
        again={incorrect}
      />
      <ReviewCard
        key={current.phrase.id + '-' + index}
        phrase={current.phrase}
        isNew={current.isNew}
        onAnswer={(isCorrect) => handleAnswer(current.phrase.id, isCorrect)}
      />
    </div>
  )
}
