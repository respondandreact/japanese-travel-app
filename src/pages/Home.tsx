import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { getAllPhrases } from '../data'
import { loadCards, loadActivity, getDueCount, computeStats, todayStr } from '../utils/srs'
import type { CategoryId } from '../types'
import SpeakerButton from '../components/SpeakerButton'

// ── Constants ────────────────────────────────────────────────────────────────

const CATEGORY_IDS: CategoryId[] = [
  'greetings', 'restaurant', 'train', 'hotel', 'shopping', 'emergencies',
]

interface StoredProgress { known: string[]; studyAgain: string[] }

// ── Time-based greeting ───────────────────────────────────────────────────────

function getGreeting() {
  const h = new Date().getHours()
  if (h < 11) return { jp: 'おはようございます', romaji: 'Ohayou gozaimasu', en: 'Good morning' }
  if (h < 17) return { jp: 'こんにちは',         romaji: 'Konnichiwa',       en: 'Good afternoon' }
  return           { jp: 'こんばんは',           romaji: 'Konbanwa',         en: 'Good evening' }
}

// ── Phrase of the Day ─────────────────────────────────────────────────────────

function getPhraseOfDay() {
  const all = getAllPhrases()
  const start = new Date(new Date().getFullYear(), 0, 0)
  const day   = Math.floor((Date.now() - start.getTime()) / 86_400_000)
  return all[day % all.length]
}

// ── Dashboard stats ───────────────────────────────────────────────────────────

function useStats() {
  return useMemo(() => {
    const seenIds = new Set<string>()
    for (const catId of CATEGORY_IDS) {
      try {
        const raw = localStorage.getItem(`flashcard-progress-${catId}`)
        if (!raw) continue
        const p = JSON.parse(raw) as StoredProgress
        p.known?.forEach((id) => seenIds.add(id))
        p.studyAgain?.forEach((id) => seenIds.add(id))
      } catch { /* skip */ }
    }
    const cards    = loadCards()
    const activity = loadActivity()
    const stats    = computeStats(cards, activity)
    const due      = getDueCount(cards, seenIds)
    const total    = getAllPhrases().length
    return { seenCount: seenIds.size, total, due, streak: stats.streak, totalLearned: stats.totalLearned }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [todayStr()])
}

// ── Sub-components ────────────────────────────────────────────────────────────

function GreetingCard() {
  const g = getGreeting()
  return (
    <div className="seigaiha-bg relative overflow-hidden rounded-2xl bg-indigo-700 p-6 text-white shadow-md
                    dark:bg-indigo-950">
      {/* Decorative circle */}
      <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-white/5" />
      <div className="absolute -bottom-10 -right-4 h-32 w-32 rounded-full bg-white/5" />

      <div className="relative flex items-start justify-between gap-4">
        <div>
          <div className="flex items-baseline gap-3">
            <p className="font-japanese text-3xl font-bold tracking-wide sm:text-4xl">{g.jp}</p>
            <SpeakerButton text={g.jp} className="text-white/70 hover:text-white" />
          </div>
          <p className="mt-1 text-base text-white/80">{g.romaji}</p>
          <p className="mt-1 text-sm text-white/70">{g.en}</p>
        </div>
        <span className="text-4xl">⛩️</span>
      </div>

      <p className="relative mt-4 text-xs text-white/60">
        {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
      </p>
    </div>
  )
}

function StatCard({
  value, label, sub, accent = false,
}: {
  value: string | number
  label: string
  sub?: string
  accent?: boolean
}) {
  return (
    <div className="card flex flex-col items-center justify-center px-3 py-4 text-center">
      <p className={`text-2xl font-bold sm:text-3xl ${accent ? 'text-rose-600 dark:text-rose-400' : 'text-indigo-700 dark:text-indigo-300'}`}>
        {value}
      </p>
      <p className="mt-0.5 text-xs font-medium text-stone-700 dark:text-stone-300">{label}</p>
      {sub && <p className="mt-0.5 text-xs text-stone-400 dark:text-stone-500">{sub}</p>}
    </div>
  )
}

function ProgressBar({ value, max }: { value: number; max: number }) {
  const pct = max === 0 ? 0 : Math.min(100, Math.round((value / max) * 100))
  return (
    <div className="card p-4 sm:p-5">
      <div className="mb-2 flex items-center justify-between">
        <p className="text-sm font-semibold text-stone-700 dark:text-stone-300">Overall progress</p>
        <span className="text-xs text-stone-500 dark:text-stone-400">{value} / {max} phrases</span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-gray-800">
        <div
          className="h-full rounded-full bg-indigo-500 transition-all duration-700"
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className="mt-1.5 text-right text-xs text-stone-400 dark:text-stone-500">{pct}% learned</p>
    </div>
  )
}

const MODES = [
  {
    to: '/lessons',
    emoji: '📚',
    label: 'Lessons',
    desc: 'Flashcards by category',
    color: 'bg-indigo-50 border-indigo-200 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:border-indigo-900 dark:hover:bg-indigo-950',
    labelColor: 'text-indigo-700 dark:text-indigo-300',
  },
  {
    to: '/dialogue',
    emoji: '💬',
    label: 'Dialogue',
    desc: 'Real conversation practice',
    color: 'bg-violet-50 border-violet-200 hover:bg-violet-100 dark:bg-violet-950/60 dark:border-violet-900 dark:hover:bg-violet-950',
    labelColor: 'text-violet-700 dark:text-violet-300',
  },
  {
    to: '/practice',
    emoji: '✏️',
    label: 'Practice',
    desc: 'Quizzes & exercises',
    color: 'bg-amber-50 border-amber-200 hover:bg-amber-100 dark:bg-amber-950/60 dark:border-amber-900 dark:hover:bg-amber-950',
    labelColor: 'text-amber-700 dark:text-amber-300',
  },
  {
    to: '/review',
    emoji: '🔁',
    label: 'Review',
    desc: 'Spaced repetition',
    color: 'bg-rose-50 border-rose-200 hover:bg-rose-100 dark:bg-rose-950/60 dark:border-rose-900 dark:hover:bg-rose-950',
    labelColor: 'text-rose-700 dark:text-rose-300',
  },
  {
    to: '/cheatsheet',
    emoji: '📋',
    label: 'Cheat Sheet',
    desc: 'Quick travel reference',
    color: 'bg-teal-50 border-teal-200 hover:bg-teal-100 dark:bg-teal-950/60 dark:border-teal-900 dark:hover:bg-teal-950',
    labelColor: 'text-teal-700 dark:text-teal-300',
  },
]

function QuickStart({ dueCount }: { dueCount: number }) {
  return (
    <div>
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-widest text-stone-400 dark:text-stone-500">
        Quick start
      </h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {MODES.map((m) => (
          <Link
            key={m.to}
            to={m.to}
            className={`relative flex flex-col items-start rounded-2xl border p-4 transition-all
                        duration-150 ${m.color}`}
          >
            {m.to === '/review' && dueCount > 0 && (
              <span className="absolute right-3 top-3 flex h-5 min-w-5 items-center justify-center
                               rounded-full bg-rose-500 px-1.5 text-xs font-bold text-white">
                {dueCount}
              </span>
            )}
            <span className="mb-2 text-2xl">{m.emoji}</span>
            <p className={`text-sm font-semibold ${m.labelColor}`}>{m.label}</p>
            <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">{m.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

function PhraseOfDay() {
  const phrase = getPhraseOfDay()
  const diff   = ['', 'Beginner', 'Intermediate', 'Advanced'][phrase.difficulty]
  const diffC  = ['', 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400',
                      'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400',
                      'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-400'][phrase.difficulty]

  return (
    <div className="card overflow-hidden">
      <div className="border-b border-stone-100 px-5 py-3 dark:border-gray-800">
        <div className="flex items-center gap-2">
          <span>🗓️</span>
          <p className="text-sm font-semibold text-stone-700 dark:text-stone-300">Phrase of the Day</p>
          <span className={`ml-auto rounded-full px-2.5 py-0.5 text-xs font-medium ${diffC}`}>{diff}</span>
        </div>
      </div>
      <div className="px-5 py-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <p className="font-japanese text-2xl font-bold text-stone-900 dark:text-stone-50 sm:text-3xl">
              {phrase.japanese}
            </p>
            <p className="mt-1 text-base font-medium text-rose-600 dark:text-rose-400">{phrase.romaji}</p>
            <p className="mt-0.5 font-mono text-xs text-stone-400">{phrase.audioPhonetic}</p>
          </div>
          <SpeakerButton text={phrase.japanese} className="mt-1 shrink-0" />
        </div>
        <div className="mt-4 rounded-xl bg-stone-50 px-4 py-3 dark:bg-gray-800">
          <p className="text-sm font-medium text-stone-700 dark:text-stone-300">{phrase.english}</p>
          {phrase.notes && (
            <p className="mt-1.5 text-xs leading-relaxed text-stone-500 dark:text-stone-400">{phrase.notes}</p>
          )}
        </div>
      </div>
    </div>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function Home() {
  const { seenCount, total, due, streak, totalLearned } = useStats()

  return (
    <div className="flex flex-col gap-5 animate-fade-in">
      <GreetingCard />

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3">
        <StatCard
          value={totalLearned}
          label="Learned"
          sub={`of ${total}`}
        />
        <StatCard
          value={due > 0 ? `📬 ${due}` : '✅'}
          label="Due today"
          sub={due > 0 ? 'needs review' : 'all caught up'}
          accent={due > 0}
        />
        <StatCard
          value={streak > 0 ? `🔥 ${streak}` : '—'}
          label="Day streak"
          sub={streak === 1 ? '1 day' : streak > 1 ? `${streak} days` : 'start today'}
        />
      </div>

      {/* Progress bar */}
      <ProgressBar value={seenCount} max={total} />

      {/* Quick start */}
      <QuickStart dueCount={due} />

      {/* Phrase of the day */}
      <PhraseOfDay />
    </div>
  )
}
