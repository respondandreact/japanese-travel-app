import { useMemo, useState } from 'react'
import type { Phrase, CategoryId } from '../types'
import { getAllPhrases } from '../data'
import {
  loadCards, saveCards,
  loadActivity, saveActivity,
  newCard, scheduleCard,
  computeStats, todayStr,
  type SRSStore, type ActivityLog, type SRSStats,
} from '../utils/srs'

const CATEGORY_IDS: CategoryId[] = [
  'greetings', 'restaurant', 'train', 'hotel', 'shopping', 'emergencies',
]
const MAX_NEW_PER_SESSION = 10

interface StoredProgress { known: string[]; studyAgain: string[] }

function getSeenIds(): Set<string> {
  const ids = new Set<string>()
  for (const catId of CATEGORY_IDS) {
    try {
      const raw = localStorage.getItem(`flashcard-progress-${catId}`)
      if (!raw) continue
      const p = JSON.parse(raw) as StoredProgress
      p.known?.forEach((id) => ids.add(id))
      p.studyAgain?.forEach((id) => ids.add(id))
    } catch { /* skip */ }
  }
  return ids
}

export interface ReviewItem {
  phrase: Phrase
  isNew: boolean
}

export interface UseSRSReturn {
  sessionQueue: ReviewItem[]
  dueCount: number
  stats: SRSStats
  answer: (phraseId: string, correct: boolean) => void
  hasProgress: boolean
}

export function useSRS(): UseSRSReturn {
  const allPhrases = useMemo(() => getAllPhrases(), [])
  const [cards, setCards] = useState<SRSStore>(() => loadCards())
  const [activity, setActivity] = useState<ActivityLog>(() => loadActivity())

  const seenIds = useMemo(() => getSeenIds(), [])
  const phraseMap = useMemo(
    () => new Map(allPhrases.map((p) => [p.id, p])),
    [allPhrases],
  )

  const today = todayStr()

  const { dueItems, newItems } = useMemo(() => {
    const due: ReviewItem[] = []
    const fresh: ReviewItem[] = []
    for (const id of seenIds) {
      const phrase = phraseMap.get(id)
      if (!phrase) continue
      const card = cards[id]
      if (!card) {
        fresh.push({ phrase, isNew: true })
      } else if (card.lastReviewed !== '' && card.nextReview <= today) {
        due.push({ phrase, isNew: false })
      }
    }
    // Sort due by most overdue first
    due.sort((a, b) => cards[a.phrase.id].nextReview.localeCompare(cards[b.phrase.id].nextReview))
    return { dueItems: due, newItems: fresh }
  }, [seenIds, phraseMap, cards, today])

  const sessionQueue = useMemo(
    () => [...dueItems, ...newItems.slice(0, MAX_NEW_PER_SESSION)],
    [dueItems, newItems],
  )

  const dueCount = dueItems.length + Math.min(newItems.length, MAX_NEW_PER_SESSION)

  const stats = useMemo(() => computeStats(cards, activity), [cards, activity])

  const hasProgress = seenIds.size > 0

  function answer(phraseId: string, correct: boolean) {
    setCards((prev) => {
      const existing = prev[phraseId] ?? newCard(phraseId)
      const updated = scheduleCard(existing, correct)
      const next = { ...prev, [phraseId]: updated }
      saveCards(next)
      return next
    })
    setActivity((prev) => {
      const next = { ...prev, [today]: (prev[today] ?? 0) + 1 }
      saveActivity(next)
      return next
    })
  }

  return { sessionQueue, dueCount, stats, answer, hasProgress }
}
