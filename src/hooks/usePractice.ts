import { useCallback, useState } from 'react'
import type { Question } from '../utils/practiceHelpers'
import { nextQuestion } from '../utils/practiceHelpers'
import { getAllPhrases } from '../data'

export interface PracticeState {
  question: Question
  streak: number
  totalAnswered: number
  totalCorrect: number
  // whether we're waiting for the user to advance after answering
  pendingAdvance: boolean
  lastCorrect: boolean | null
}

interface UsePracticeReturn extends PracticeState {
  answer: (correct: boolean) => void
  advance: () => void
}

function freshQuestion(): Question {
  return nextQuestion(getAllPhrases())
}

export function usePractice(): UsePracticeReturn {
  const [question, setQuestion] = useState<Question>(freshQuestion)
  const [streak, setStreak] = useState(0)
  const [totalAnswered, setTotalAnswered] = useState(0)
  const [totalCorrect, setTotalCorrect] = useState(0)
  const [pendingAdvance, setPendingAdvance] = useState(false)
  const [lastCorrect, setLastCorrect] = useState<boolean | null>(null)

  // Called once when the user selects an answer (before they click "Next")
  const answer = useCallback((correct: boolean) => {
    setLastCorrect(correct)
    setTotalAnswered((n) => n + 1)
    if (correct) {
      setTotalCorrect((n) => n + 1)
      setStreak((s) => s + 1)
    } else {
      setStreak(0)
    }
    setPendingAdvance(true)
  }, [])

  // Called when the user clicks "Next question"
  const advance = useCallback(() => {
    setPendingAdvance(false)
    setLastCorrect(null)
    setQuestion(freshQuestion())
  }, [])

  return {
    question,
    streak,
    totalAnswered,
    totalCorrect,
    pendingAdvance,
    lastCorrect,
    answer,
    advance,
  }
}
