import type { SRSStats } from '../../utils/srs'

interface StatsViewProps {
  stats: SRSStats
  totalPhrases: number
}

const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const DAY_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

function heatColor(count: number, isFuture: boolean): string {
  if (isFuture || count === 0) return 'bg-gray-100 dark:bg-gray-800'
  if (count <= 2)  return 'bg-indigo-200 dark:bg-indigo-900'
  if (count <= 5)  return 'bg-indigo-400 dark:bg-indigo-700'
  if (count <= 9)  return 'bg-indigo-600'
  return 'bg-indigo-800'
}

export default function StatsView({ stats, totalPhrases }: StatsViewProps) {
  const { totalLearned, streak, nextDueDate, heatmap } = stats

  const monthMarkers: Array<{ col: number; label: string }> = []
  heatmap.forEach((week, col) => {
    const firstDay = week.find((d) => !d.isFuture && d.date)
    if (!firstDay) return
    const d = new Date(firstDay.date + 'T00:00:00')
    if (d.getDate() <= 7) {
      monthMarkers.push({ col, label: MONTH_LABELS[d.getMonth()] })
    }
  })

  return (
    <div className="space-y-8">

      {/* ── Summary cards ── */}
      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 text-center shadow-sm dark:border-gray-700 dark:bg-gray-900">
          <p className="text-3xl font-bold text-gray-900 dark:text-gray-50">{totalLearned}</p>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Phrases learned</p>
          <p className="mt-0.5 text-xs text-gray-400 dark:text-gray-500">of {totalPhrases} total</p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5 text-center shadow-sm dark:border-gray-700 dark:bg-gray-900">
          <p className="text-3xl font-bold text-gray-900 dark:text-gray-50">
            {streak > 0 ? `🔥 ${streak}` : '—'}
          </p>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Day streak</p>
          <p className="mt-0.5 text-xs text-gray-400 dark:text-gray-500">
            {streak === 1 ? '1 day in a row' : streak > 1 ? `${streak} days in a row` : 'No streak yet'}
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5 text-center shadow-sm dark:border-gray-700 dark:bg-gray-900">
          <p className="text-3xl font-bold text-gray-900 dark:text-gray-50">
            {nextDueDate
              ? nextDueDate === new Date().toISOString().slice(0, 10)
                ? '📬'
                : '✅'
              : '—'}
          </p>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Next review</p>
          <p className="mt-0.5 text-xs text-gray-400 dark:text-gray-500">
            {nextDueDate ?? 'No cards scheduled'}
          </p>
        </div>
      </div>

      {/* ── Heatmap ── */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900">
        <h3 className="mb-4 text-sm font-semibold text-gray-700 dark:text-gray-300">Practice activity</h3>

        {/* Month labels */}
        <div className="mb-1 flex" style={{ paddingLeft: '1.5rem' }}>
          {heatmap.map((_, col) => {
            const marker = monthMarkers.find((m) => m.col === col)
            return (
              <div key={col} className="flex-1 text-center">
                {marker && (
                  <span className="text-xs text-gray-400 dark:text-gray-500">{marker.label}</span>
                )}
              </div>
            )
          })}
        </div>

        <div className="flex gap-0.5">
          {/* Day-of-week labels */}
          <div className="mr-1 flex flex-col justify-around" style={{ width: '1rem' }}>
            {DAY_LABELS.map((l, i) => (
              <span key={i} className="text-center text-xs leading-none text-gray-400 dark:text-gray-500">
                {i % 2 === 1 ? l : ''}
              </span>
            ))}
          </div>

          {/* Grid columns = weeks */}
          {heatmap.map((week, wIdx) => (
            <div key={wIdx} className="flex flex-1 flex-col gap-0.5">
              {week.map((day, dIdx) => (
                <div
                  key={dIdx}
                  title={day.isFuture ? '' : `${day.date}: ${day.count} reviews`}
                  className={`aspect-square w-full rounded-sm ${heatColor(day.count, day.isFuture)}`}
                />
              ))}
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="mt-3 flex items-center justify-end gap-1.5">
          <span className="text-xs text-gray-400 dark:text-gray-500">Less</span>
          {[
            'bg-gray-100 dark:bg-gray-800',
            'bg-indigo-200 dark:bg-indigo-900',
            'bg-indigo-400 dark:bg-indigo-700',
            'bg-indigo-600',
            'bg-indigo-800',
          ].map((c, i) => (
            <div key={i} className={`h-3 w-3 rounded-sm ${c}`} />
          ))}
          <span className="text-xs text-gray-400 dark:text-gray-500">More</span>
        </div>
      </div>

      {/* ── Progress by category ── */}
      <CategoryProgress totalLearned={totalLearned} totalPhrases={totalPhrases} />
    </div>
  )
}

function CategoryProgress({ totalLearned, totalPhrases }: { totalLearned: number; totalPhrases: number }) {
  const pct = totalPhrases === 0 ? 0 : Math.round((totalLearned / totalPhrases) * 100)
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900">
      <h3 className="mb-3 text-sm font-semibold text-gray-700 dark:text-gray-300">Overall progress</h3>
      <div className="mb-1 flex justify-between text-xs text-gray-500 dark:text-gray-400">
        <span>{totalLearned} phrases in SRS</span>
        <span>{pct}%</span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
        <div
          className="h-full rounded-full bg-indigo-500 transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className="mt-2 text-xs text-gray-400 dark:text-gray-500">
        {totalPhrases - totalLearned} phrases still to learn
      </p>
    </div>
  )
}
