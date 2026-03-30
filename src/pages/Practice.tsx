import { useEffect, useRef, useState } from 'react'
import { usePractice } from '../hooks/usePractice'
import StreakCounter from '../components/practice/StreakCounter'
import MultipleChoice from '../components/practice/MultipleChoice'
import TypeRomaji from '../components/practice/TypeRomaji'
import Arrange from '../components/practice/Arrange'
import { getAllPhrases } from '../data'
import { lessons } from '../data'

// ── No-progress gate ─────────────────────────────────────────────────────────

function NoProgressGate() {
  const total = getAllPhrases().length
  return (
    <div className="mx-auto max-w-md rounded-2xl border border-gray-200 bg-white p-10 text-center shadow-sm">
      <div className="mb-3 text-4xl">📖</div>
      <h3 className="mb-2 text-xl font-bold text-gray-800">Start with Lessons first</h3>
      <p className="mb-6 text-sm text-gray-500">
        Practice pulls questions from phrases you've already seen in Lessons. We have {total}{' '}
        phrases across {lessons.length} categories — go explore a few first!
      </p>
      <a
        href="/lessons"
        className="inline-block rounded-xl bg-red-600 px-6 py-2.5 font-semibold text-white hover:bg-red-700 transition-colors"
      >
        Go to Lessons
      </a>
    </div>
  )
}

// ── Exercise type label ───────────────────────────────────────────────────────

const EXERCISE_LABELS: Record<string, string> = {
  mcJP: 'Multiple choice',
  mcEN: 'Multiple choice',
  typeRomaji: 'Type the romaji',
  arrange: 'Arrange the phrase',
}

// ── Main page ────────────────────────────────────────────────────────────────

export default function Practice() {
  const { question, streak, totalAnswered, totalCorrect, answer, advance } = usePractice()
  const cardRef = useRef<HTMLDivElement>(null)
  const [pulseKey, setPulseKey] = useState(0)

  const hasProgress = (() => {
    try {
      return ['greetings', 'restaurant', 'train', 'hotel', 'shopping', 'emergencies'].some(
        (id) => localStorage.getItem(`flashcard-progress-${id}`) !== null,
      )
    } catch {
      return false
    }
  })()

  function handleAnswer(correct: boolean) {
    answer(correct)
    if (correct) setPulseKey((k) => k + 1)
  }

  // Correct-answer pulse animation
  useEffect(() => {
    if (pulseKey === 0) return
    const el = cardRef.current
    if (!el) return
    el.classList.remove('correct-pulse')
    void el.offsetWidth // reflow
    el.classList.add('correct-pulse')
    const t = setTimeout(() => el.classList.remove('correct-pulse'), 600)
    return () => clearTimeout(t)
  }, [pulseKey])

  if (!hasProgress) return <NoProgressGate />

  return (
    <div className="mx-auto max-w-lg">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">Practice</h2>
        <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-500">
          {EXERCISE_LABELS[question.type]}
        </span>
      </div>

      <StreakCounter streak={streak} total={totalAnswered} correct={totalCorrect} />

      <div ref={cardRef}>
        {(question.type === 'mcJP' || question.type === 'mcEN') && (
          <MultipleChoice
            key={question.uid}
            question={question}
            onAnswer={handleAnswer}
            onAdvance={advance}
          />
        )}
        {question.type === 'typeRomaji' && (
          <TypeRomaji
            key={question.uid}
            question={question}
            onAnswer={handleAnswer}
            onAdvance={advance}
          />
        )}
        {question.type === 'arrange' && (
          <Arrange
            key={question.uid}
            question={question}
            onAnswer={handleAnswer}
            onAdvance={advance}
          />
        )}
      </div>
    </div>
  )
}
