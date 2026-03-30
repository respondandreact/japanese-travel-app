interface UserBubbleProps {
  japanese: string
  romaji: string
  english: string
  correct: boolean
}

export default function UserBubble({ japanese, romaji, english, correct }: UserBubbleProps) {
  return (
    <div className="flex items-start justify-end gap-3">
      <div
        className={`max-w-xs rounded-2xl rounded-tr-sm px-4 py-3 shadow-sm ${
          correct ? 'bg-indigo-600 text-white' : 'bg-orange-100 border border-orange-300 dark:bg-orange-950 dark:border-orange-800'
        }`}
      >
        <p className={`text-base font-medium ${correct ? 'text-white' : 'text-orange-800 dark:text-orange-200'}`}>
          {japanese}
        </p>
        <p className={`mt-0.5 text-xs ${correct ? 'text-indigo-200' : 'text-orange-500 dark:text-orange-400'}`}>{romaji}</p>
        <p className={`mt-1 text-xs italic ${correct ? 'text-indigo-100' : 'text-orange-600 dark:text-orange-300'}`}>{english}</p>
        {!correct && (
          <p className="mt-1.5 text-xs font-medium text-orange-700 dark:text-orange-400">← incorrect</p>
        )}
      </div>
      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-lg ${
          correct ? 'bg-indigo-100 dark:bg-indigo-950' : 'bg-orange-100 dark:bg-orange-950'
        }`}
      >
        🧑
      </div>
    </div>
  )
}
