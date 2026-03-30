import { useEffect, useRef, useState } from 'react'

interface StreakCounterProps {
  streak: number
  total: number
  correct: number
}

export default function StreakCounter({ streak, total, correct }: StreakCounterProps) {
  const prevStreak = useRef(streak)
  const [bump, setBump] = useState(false)

  useEffect(() => {
    if (streak > prevStreak.current) {
      setBump(true)
      const t = setTimeout(() => setBump(false), 600)
      return () => clearTimeout(t)
    }
    prevStreak.current = streak
  }, [streak])

  const accuracy = total === 0 ? 0 : Math.round((correct / total) * 100)

  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-2">
        <span
          className={`text-2xl transition-transform duration-300 ${bump ? 'scale-150' : 'scale-100'}`}
          style={{ display: 'inline-block' }}
        >
          🔥
        </span>
        <div>
          <span className="text-lg font-bold text-gray-800 dark:text-gray-100">{streak}</span>
          <span className="ml-1 text-sm text-gray-500 dark:text-gray-400">streak</span>
        </div>
      </div>
      <div className="text-right text-sm text-gray-500 dark:text-gray-400">
        <span className="font-semibold text-gray-700 dark:text-gray-200">{correct}</span>/{total} correct
        {total > 0 && (
          <span className="ml-2 text-xs text-gray-400 dark:text-gray-500">({accuracy}%)</span>
        )}
      </div>
    </div>
  )
}
