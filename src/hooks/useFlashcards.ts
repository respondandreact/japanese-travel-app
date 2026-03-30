import { useState, useCallback, useEffect } from 'react'
import type { Phrase, CategoryId } from '../types'

interface PersistedProgress {
  known: string[]
  studyAgain: string[]
  lastStudied: string
}

function storageKey(id: CategoryId) {
  return `flashcard-progress-${id}`
}

function loadProgress(id: CategoryId): PersistedProgress | null {
  try {
    const raw = localStorage.getItem(storageKey(id))
    return raw ? (JSON.parse(raw) as PersistedProgress) : null
  } catch {
    return null
  }
}

function saveProgress(id: CategoryId, progress: PersistedProgress) {
  try {
    localStorage.setItem(storageKey(id), JSON.stringify(progress))
  } catch {
    // localStorage unavailable — silently ignore
  }
}

export type CardAction = 'knew' | 'again'
export type DeckMode = 'all' | 'studyAgain'

interface UseFlashcardsReturn {
  current: Phrase | null
  deckSize: number
  position: number           // 1-based index of current card
  isFlipped: boolean
  isComplete: boolean
  sessionKnown: number
  sessionAgain: number
  savedProgress: PersistedProgress | null
  flip: () => void
  act: (action: CardAction) => void
  restart: (mode?: DeckMode) => void
}

export function useFlashcards(
  phrases: Phrase[],
  lessonId: CategoryId,
): UseFlashcardsReturn {
  const [savedProgress] = useState<PersistedProgress | null>(() =>
    loadProgress(lessonId),
  )

  const buildDeck = useCallback(
    (mode: DeckMode): Phrase[] => {
      if (mode === 'studyAgain' && savedProgress?.studyAgain.length) {
        const ids = new Set(savedProgress.studyAgain)
        return phrases.filter((p) => ids.has(p.id))
      }
      return [...phrases]
    },
    [phrases, savedProgress],
  )

  const [deck, setDeck] = useState<Phrase[]>(() => buildDeck('all'))
  const [index, setIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [sessionKnown, setSessionKnown] = useState<string[]>([])
  const [sessionAgain, setSessionAgain] = useState<string[]>([])

  const current = deck[index] ?? null
  const isComplete = index >= deck.length

  // Persist whenever session ends
  useEffect(() => {
    if (!isComplete || deck.length === 0) return
    const progress: PersistedProgress = {
      known: sessionKnown,
      studyAgain: sessionAgain,
      lastStudied: new Date().toISOString(),
    }
    saveProgress(lessonId, progress)
  }, [isComplete, sessionKnown, sessionAgain, lessonId, deck.length])

  const flip = useCallback(() => setIsFlipped((v) => !v), [])

  const act = useCallback(
    (action: CardAction) => {
      if (!current) return
      if (action === 'knew') {
        setSessionKnown((prev) => [...prev, current.id])
      } else {
        setSessionAgain((prev) => [...prev, current.id])
      }
      setIsFlipped(false)
      setIndex((i) => i + 1)
    },
    [current],
  )

  const restart = useCallback(
    (mode: DeckMode = 'all') => {
      setDeck(buildDeck(mode))
      setIndex(0)
      setIsFlipped(false)
      setSessionKnown([])
      setSessionAgain([])
    },
    [buildDeck],
  )

  return {
    current,
    deckSize: deck.length,
    position: Math.min(index + 1, deck.length),
    isFlipped,
    isComplete,
    sessionKnown: sessionKnown.length,
    sessionAgain: sessionAgain.length,
    savedProgress,
    flip,
    act,
    restart,
  }
}
