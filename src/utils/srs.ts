// ── Types ────────────────────────────────────────────────────────────────────

export interface SRSCard {
  phraseId: string
  interval: number            // days until next review
  easeFactor: number          // multiplier, min 1.3
  consecutiveCorrect: number
  nextReview: string          // "YYYY-MM-DD"
  lastReviewed: string        // "YYYY-MM-DD", empty string = never reviewed
}

export type SRSStore    = Record<string, SRSCard>
export type ActivityLog = Record<string, number>   // date → review count

// ── Date helpers ─────────────────────────────────────────────────────────────

export function todayStr(): string {
  return new Date().toISOString().slice(0, 10)
}

export function addDays(dateStr: string, days: number): string {
  const d = new Date(dateStr + 'T00:00:00')
  d.setDate(d.getDate() + days)
  return d.toISOString().slice(0, 10)
}

// ── Scheduling ───────────────────────────────────────────────────────────────

// First five correct answers follow fixed steps: 1 → 3 → 7 → 14 → 30 days.
// After that the interval compounds by easeFactor.
const FIXED_INTERVALS = [1, 3, 7, 14, 30]

export function newCard(phraseId: string): SRSCard {
  return {
    phraseId,
    interval: 1,
    easeFactor: 2.5,
    consecutiveCorrect: 0,
    nextReview: todayStr(),   // due immediately
    lastReviewed: '',
  }
}

export function scheduleCard(card: SRSCard, correct: boolean): SRSCard {
  const today = todayStr()
  if (!correct) {
    return {
      ...card,
      interval: 1,
      easeFactor: Math.max(1.3, card.easeFactor - 0.2),
      consecutiveCorrect: 0,
      nextReview: addDays(today, 1),
      lastReviewed: today,
    }
  }
  const nextConsecutive = card.consecutiveCorrect + 1
  const nextInterval =
    nextConsecutive <= FIXED_INTERVALS.length
      ? FIXED_INTERVALS[nextConsecutive - 1]
      : Math.round(card.interval * card.easeFactor)
  return {
    ...card,
    interval: nextInterval,
    easeFactor: Math.min(2.5, card.easeFactor + 0.1),
    consecutiveCorrect: nextConsecutive,
    nextReview: addDays(today, nextInterval),
    lastReviewed: today,
  }
}

// ── localStorage ─────────────────────────────────────────────────────────────

const SRS_KEY      = 'srs-cards'
const ACTIVITY_KEY = 'srs-activity'

export function loadCards(): SRSStore {
  try {
    const raw = localStorage.getItem(SRS_KEY)
    return raw ? (JSON.parse(raw) as SRSStore) : {}
  } catch { return {} }
}

export function saveCards(store: SRSStore): void {
  try { localStorage.setItem(SRS_KEY, JSON.stringify(store)) } catch { /* ignore */ }
}

export function loadActivity(): ActivityLog {
  try {
    const raw = localStorage.getItem(ACTIVITY_KEY)
    return raw ? (JSON.parse(raw) as ActivityLog) : {}
  } catch { return {} }
}

export function saveActivity(log: ActivityLog): void {
  try { localStorage.setItem(ACTIVITY_KEY, JSON.stringify(log)) } catch { /* ignore */ }
}

// ── Stats ────────────────────────────────────────────────────────────────────

export interface SRSStats {
  totalLearned: number            // cards with at least one review
  streak: number                  // consecutive days with any review activity
  nextDueDate: string | null      // earliest nextReview across all cards
  heatmap: HeatmapWeek[]
}

export interface HeatmapDay {
  date: string          // "YYYY-MM-DD", empty string for padding
  count: number
  isFuture: boolean
}

export type HeatmapWeek = HeatmapDay[]   // always 7 entries (Sun→Sat)

export function computeStats(cards: SRSStore, activity: ActivityLog): SRSStats {
  const today = todayStr()

  const totalLearned = Object.values(cards).filter((c) => c.lastReviewed !== '').length

  // Streak: consecutive days ending today (or yesterday if nothing done today yet)
  const streak = computeStreak(activity, today)

  // Earliest upcoming review
  const upcoming = Object.values(cards)
    .filter((c) => c.lastReviewed !== '' && c.nextReview > today)
    .map((c) => c.nextReview)
    .sort()
  const nextDueDate = upcoming[0] ?? null

  const heatmap = buildHeatmap(activity, today)

  return { totalLearned, streak, nextDueDate, heatmap }
}

function computeStreak(activity: ActivityLog, today: string): number {
  let cursor = today
  // If today has no reviews yet, we still allow the streak to be alive from yesterday
  if ((activity[cursor] ?? 0) === 0) {
    cursor = addDays(today, -1)
    if ((activity[cursor] ?? 0) === 0) return 0
  }
  let streak = 0
  while ((activity[cursor] ?? 0) > 0) {
    streak++
    cursor = addDays(cursor, -1)
  }
  return streak
}

function buildHeatmap(activity: ActivityLog, today: string): HeatmapWeek[] {
  // Show 16 full weeks. Always start on Sunday.
  const todayDate = new Date(today + 'T00:00:00')
  const dayOfWeek = todayDate.getDay() // 0 = Sunday

  // Go back to the Sunday of the current week, then 15 more weeks
  const startDate = new Date(todayDate)
  startDate.setDate(todayDate.getDate() - dayOfWeek - 15 * 7)

  const weeks: HeatmapWeek[] = []
  for (let w = 0; w < 16; w++) {
    const week: HeatmapDay[] = []
    for (let d = 0; d < 7; d++) {
      const cell = new Date(startDate)
      cell.setDate(startDate.getDate() + w * 7 + d)
      const dateStr = cell.toISOString().slice(0, 10)
      const isFuture = dateStr > today
      week.push({ date: dateStr, count: isFuture ? 0 : (activity[dateStr] ?? 0), isFuture })
    }
    weeks.push(week)
  }
  return weeks
}

// ── Due-count helper (usable outside React) ──────────────────────────────────

export function getDueCount(cards: SRSStore, seenIds: Set<string>): number {
  const today = todayStr()
  const due = [...seenIds].filter((id) => {
    const c = cards[id]
    return c && c.lastReviewed !== '' && c.nextReview <= today
  }).length
  const newCount = [...seenIds].filter((id) => !cards[id]).length
  return due + Math.min(newCount, 10)
}
