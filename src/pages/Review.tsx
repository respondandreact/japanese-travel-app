import { useState } from 'react'
import { useSRS } from '../hooks/useSRS'
import { getAllPhrases } from '../data'
import ReviewSession from '../components/review/ReviewSession'
import StatsView from '../components/review/StatsView'

type Tab = 'review' | 'stats'

function GateCard({ emoji, title, body, cta, href }: {
  emoji: string; title: string; body: string; cta: string; href: string
}) {
  return (
    <div className="card mx-auto max-w-md p-10 text-center">
      <div className="mb-3 text-4xl">{emoji}</div>
      <h3 className="mb-2 text-xl font-bold text-stone-800 dark:text-stone-100">{title}</h3>
      <p className="mb-6 text-sm text-stone-500 dark:text-stone-400">{body}</p>
      <a href={href} className="inline-block rounded-xl bg-indigo-600 px-6 py-2.5 font-semibold
                                text-white hover:bg-indigo-700 transition-colors">
        {cta}
      </a>
    </div>
  )
}

export default function Review() {
  const [tab, setTab] = useState<Tab>('review')
  const { sessionQueue, dueCount, stats, answer, hasProgress } = useSRS()
  const totalPhrases = getAllPhrases().length

  return (
    <div className="mx-auto max-w-lg">
      {/* Header + tabs */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-stone-800 dark:text-stone-100">Review</h2>
          {dueCount > 0 && (
            <p className="text-sm text-rose-500 dark:text-rose-400">
              {dueCount} card{dueCount !== 1 ? 's' : ''} due today
            </p>
          )}
        </div>
        <div className="flex rounded-xl border border-stone-200 bg-stone-100 p-1
                        dark:border-gray-800 dark:bg-gray-900">
          {(['review', 'stats'] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-lg px-4 py-1.5 text-sm font-medium capitalize transition-colors ${
                tab === t
                  ? 'bg-white text-stone-900 shadow-sm dark:bg-gray-800 dark:text-stone-100'
                  : 'text-stone-500 hover:text-stone-700 dark:text-stone-400 dark:hover:text-stone-200'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {tab === 'review' && (
        <>
          {!hasProgress && (
            <GateCard
              emoji="📖"
              title="Nothing to review yet"
              body="Review is powered by spaced repetition. Finish a Lesson first — phrases you see there will automatically appear here for long-term review."
              cta="Go to Lessons"
              href="/lessons"
            />
          )}
          {hasProgress && sessionQueue.length === 0 && (
            <div className="card mx-auto max-w-md p-10 text-center">
              <div className="mb-3 text-4xl">✅</div>
              <h3 className="mb-2 text-xl font-bold text-stone-800 dark:text-stone-100">All caught up!</h3>
              <p className="text-sm text-stone-500 dark:text-stone-400">
                No cards due right now.{' '}
                {stats.nextDueDate
                  ? `Next review: ${stats.nextDueDate}.`
                  : 'Complete some lessons to add more phrases.'}
              </p>
            </div>
          )}
          {hasProgress && sessionQueue.length > 0 && (
            <ReviewSession queue={sessionQueue} onAnswer={answer} />
          )}
        </>
      )}

      {tab === 'stats' && <StatsView stats={stats} totalPhrases={totalPhrases} />}
    </div>
  )
}
