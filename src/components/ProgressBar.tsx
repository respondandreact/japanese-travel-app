interface ProgressBarProps {
  position: number
  total: number
  known: number
  again: number
}

export default function ProgressBar({ position, total, known, again }: ProgressBarProps) {
  const reviewed = known + again
  const pct = total === 0 ? 0 : Math.round((reviewed / total) * 100)

  return (
    <div className="mb-6">
      <div className="mb-1 flex items-center justify-between text-sm text-stone-500 dark:text-stone-400">
        <span>
          Card{' '}
          <span className="font-semibold text-stone-700 dark:text-stone-200">{Math.min(position, total)}</span>
          {' '}of{' '}
          <span className="font-semibold text-stone-700 dark:text-stone-200">{total}</span>
        </span>
        <span className="flex gap-3">
          <span className="text-emerald-600 dark:text-emerald-400">{known} knew it</span>
          <span className="text-amber-500 dark:text-amber-400">{again} study again</span>
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-gray-800">
        <div className="flex h-full">
          <div
            className="h-full bg-emerald-500 transition-all duration-300"
            style={{ width: `${total ? (known / total) * 100 : 0}%` }}
          />
          <div
            className="h-full bg-amber-400 transition-all duration-300"
            style={{ width: `${total ? (again / total) * 100 : 0}%` }}
          />
        </div>
      </div>
      <div className="mt-1 text-right text-xs text-stone-400 dark:text-stone-500">{pct}% complete</div>
    </div>
  )
}
