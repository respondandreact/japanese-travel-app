interface CompletionScreenProps {
  total: number
  known: number
  again: number
  onRestartAll: () => void
  onRestartAgain: () => void
}

export default function CompletionScreen({ total, known, again, onRestartAll, onRestartAgain }: CompletionScreenProps) {
  const pct = total === 0 ? 0 : Math.round((known / total) * 100)

  return (
    <div className="card mx-auto max-w-lg p-10 text-center">
      <div className="mb-2 text-5xl">{pct >= 80 ? '🎉' : pct >= 50 ? '📚' : '💪'}</div>
      <h3 className="mb-1 text-2xl font-bold text-stone-800 dark:text-stone-100">Deck complete!</h3>
      <p className="mb-6 text-stone-500 dark:text-stone-400">You reviewed all {total} cards</p>

      <div className="mb-8 flex justify-center gap-8">
        <div>
          <p className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">{known}</p>
          <p className="text-sm text-stone-500 dark:text-stone-400">Knew it</p>
        </div>
        <div>
          <p className="text-3xl font-bold text-amber-500 dark:text-amber-400">{again}</p>
          <p className="text-sm text-stone-500 dark:text-stone-400">Study again</p>
        </div>
        <div>
          <p className="text-3xl font-bold text-stone-700 dark:text-stone-200">{pct}%</p>
          <p className="text-sm text-stone-500 dark:text-stone-400">Score</p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {again > 0 && (
          <button
            onClick={onRestartAgain}
            className="w-full rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white
                       hover:bg-indigo-700 transition-colors"
          >
            Study the {again} cards I missed
          </button>
        )}
        <button
          onClick={onRestartAll}
          className="w-full rounded-xl border border-stone-200 px-6 py-3 font-semibold
                     text-stone-700 hover:bg-stone-50 transition-colors
                     dark:border-gray-800 dark:text-stone-300 dark:hover:bg-gray-800"
        >
          Restart full deck
        </button>
      </div>
    </div>
  )
}
