import type { Phrase, CategoryId } from '../types'
import { getAllPhrases } from '../data'

// ── Types ────────────────────────────────────────────────────────────────────

export type ExerciseType = 'mcJP' | 'mcEN' | 'typeRomaji' | 'arrange'

export interface MCQuestion {
  uid: string
  type: 'mcJP' | 'mcEN'
  phrase: Phrase
  options: string[]      // 4 options, shuffled
  correctOption: string
}

export interface TypeQuestion {
  uid: string
  type: 'typeRomaji'
  phrase: Phrase
}

export interface ArrangeQuestion {
  uid: string
  type: 'arrange'
  phrase: Phrase
  scrambled: string[]    // romaji tokens in random order
  correctOrder: string[] // romaji tokens in correct order
}

export type Question = MCQuestion | TypeQuestion | ArrangeQuestion

// ── Helpers ──────────────────────────────────────────────────────────────────

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function tokenizeRomaji(romaji: string): string[] {
  return romaji
    .replace(/[?！？。、～!]/g, '')
    .split(/\s+/)
    .filter(Boolean)
}

function pickDistractors(target: Phrase, pool: Phrase[], count = 3): Phrase[] {
  // prefer same-difficulty distractors, fall back to any
  const same = pool.filter((p) => p.id !== target.id && p.difficulty === target.difficulty)
  const rest = pool.filter((p) => p.id !== target.id && p.difficulty !== target.difficulty)
  const candidates = shuffle([...same, ...rest])
  // deduplicate by english to avoid near-identical options
  const seen = new Set<string>()
  const out: Phrase[] = []
  for (const p of candidates) {
    if (!seen.has(p.english) && !seen.has(p.japanese)) {
      seen.add(p.english)
      seen.add(p.japanese)
      out.push(p)
      if (out.length === count) break
    }
  }
  return out
}

// ── Weighted pool from localStorage ─────────────────────────────────────────

const CATEGORY_IDS: CategoryId[] = [
  'greetings', 'restaurant', 'train', 'hotel', 'shopping', 'emergencies',
]
const STUDY_AGAIN_WEIGHT = 3

interface StoredProgress {
  known: string[]
  studyAgain: string[]
}

export function loadWeightedPool(allPhrases: Phrase[]): Phrase[] {
  const seenIds = new Set<string>()
  const studyAgainIds = new Set<string>()

  for (const catId of CATEGORY_IDS) {
    try {
      const raw = localStorage.getItem(`flashcard-progress-${catId}`)
      if (!raw) continue
      const prog = JSON.parse(raw) as StoredProgress
      prog.known?.forEach((id) => seenIds.add(id))
      prog.studyAgain?.forEach((id) => {
        seenIds.add(id)
        studyAgainIds.add(id)
      })
    } catch {
      // corrupt entry — skip
    }
  }

  const base = seenIds.size > 0
    ? allPhrases.filter((p) => seenIds.has(p.id))
    : allPhrases // fallback: all phrases if nothing seen yet

  const weighted: Phrase[] = []
  for (const phrase of base) {
    const weight = studyAgainIds.has(phrase.id) ? STUDY_AGAIN_WEIGHT : 1
    for (let i = 0; i < weight; i++) weighted.push(phrase)
  }

  return weighted
}

// ── Question builder ─────────────────────────────────────────────────────────

function uid(phrase: Phrase, type: ExerciseType) {
  return `${phrase.id}-${type}-${Math.random().toString(36).slice(2)}`
}

export function buildQuestion(phrase: Phrase, type: ExerciseType): Question {
  const allPhrases = getAllPhrases()

  if (type === 'mcJP') {
    const distractors = pickDistractors(phrase, allPhrases, 3)
    const options = shuffle([phrase.english, ...distractors.map((d) => d.english)])
    return { uid: uid(phrase, type), type, phrase, options, correctOption: phrase.english }
  }

  if (type === 'mcEN') {
    const distractors = pickDistractors(phrase, allPhrases, 3)
    const options = shuffle([phrase.japanese, ...distractors.map((d) => d.japanese)])
    return { uid: uid(phrase, type), type, phrase, options, correctOption: phrase.japanese }
  }

  if (type === 'typeRomaji') {
    return { uid: uid(phrase, type), type, phrase }
  }

  // arrange
  const correctOrder = tokenizeRomaji(phrase.romaji)
  const scrambled = shuffle([...correctOrder])
  return { uid: uid(phrase, type), type, phrase, scrambled, correctOrder }
}

export function pickExerciseType(phrase: Phrase): ExerciseType {
  const tokens = tokenizeRomaji(phrase.romaji)
  const types: ExerciseType[] = ['mcJP', 'mcEN', 'typeRomaji']
  if (tokens.length >= 2) types.push('arrange')
  return types[Math.floor(Math.random() * types.length)]
}

export function nextQuestion(allPhrases: Phrase[]): Question {
  const pool = loadWeightedPool(allPhrases)
  const phrase = pool[Math.floor(Math.random() * pool.length)]
  const type = pickExerciseType(phrase)
  return buildQuestion(phrase, type)
}
