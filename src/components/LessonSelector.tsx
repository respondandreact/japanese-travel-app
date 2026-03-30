import type { Lesson } from '../types'

interface LessonSelectorProps {
  lessons: Lesson[]
  onSelect: (lesson: Lesson) => void
}

const categoryEmoji: Record<string, string> = {
  greetings: '👋',
  restaurant: '🍜',
  train: '🚄',
  hotel: '🏨',
  shopping: '🛍️',
  emergencies: '🆘',
}

export default function LessonSelector({ lessons, onSelect }: LessonSelectorProps) {
  return (
    <div>
      <h2 className="mb-1 text-2xl font-bold text-stone-800 dark:text-stone-100">Lessons</h2>
      <p className="mb-6 text-stone-500 dark:text-stone-400">Choose a category to start a flashcard session.</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {lessons.map((lesson) => (
          <button
            key={lesson.id}
            onClick={() => onSelect(lesson)}
            className="card flex items-start gap-4 p-5 text-left transition-all
                       hover:border-indigo-300 hover:shadow-md
                       dark:hover:border-indigo-700"
          >
            <span className="text-3xl">{categoryEmoji[lesson.id] ?? '📖'}</span>
            <div>
              <p className="font-semibold text-stone-800 dark:text-stone-100">{lesson.category}</p>
              <p className="mt-0.5 text-sm text-stone-500 dark:text-stone-400">{lesson.description.slice(0, 80)}…</p>
              <p className="mt-2 text-xs text-stone-400 dark:text-stone-500">{lesson.phrases.length} phrases</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
