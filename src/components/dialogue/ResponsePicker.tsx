import { useMemo, useState } from 'react'
import type { DialogueUserTurn } from '../../types'

interface Option {
  japanese: string
  romaji: string
  english: string
  isCorrect: boolean
}

export interface PickedOption {
  japanese: string
  romaji: string
  english: string
  correct: boolean
}

interface ResponsePickerProps {
  turn: DialogueUserTurn
  onAnswer: (picked: PickedOption) => void
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function ResponsePicker({ turn, onAnswer }: ResponsePickerProps) {
  const options: Option[] = useMemo(
    () =>
      shuffle([
        { ...turn.correct, isCorrect: true },
        { ...turn.distractors[0], isCorrect: false },
        { ...turn.distractors[1], isCorrect: false },
      ]),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [turn.correct.japanese],
  )

  const [selected, setSelected] = useState<number | null>(null)
  const answered = selected !== null

  function choose(idx: number) {
    if (answered) return
    setSelected(idx)
    const opt = options[idx]
    onAnswer({ japanese: opt.japanese, romaji: opt.romaji, english: opt.english, correct: opt.isCorrect })
  }

  return (
    <div className="mt-4">
      <p className="mb-3 text-xs font-medium uppercase tracking-widest text-gray-400 dark:text-gray-500">
        Your response — choose wisely
      </p>
      <div className="flex flex-col gap-2.5">
        {options.map((opt, idx) => {
          let border = 'border-gray-200 bg-white hover:border-indigo-300 hover:bg-indigo-50 dark:border-gray-700 dark:bg-gray-900 dark:hover:border-indigo-600 dark:hover:bg-indigo-950'
          let icon = null
          if (answered) {
            if (opt.isCorrect) {
              border = 'border-green-400 bg-green-50 dark:bg-green-950 dark:border-green-700'
              icon = <span className="text-green-600 dark:text-green-400">✓</span>
            } else if (idx === selected) {
              border = 'border-red-400 bg-red-50 dark:bg-red-950 dark:border-red-700'
              icon = <span className="text-red-500 dark:text-red-400">✗</span>
            } else {
              border = 'border-gray-100 bg-gray-50 opacity-60 dark:border-gray-800 dark:bg-gray-900'
            }
          }
          return (
            <button
              key={idx}
              onClick={() => choose(idx)}
              disabled={answered}
              className={`flex items-start gap-3 rounded-xl border-2 p-3.5 text-left transition-all duration-150 ${border}`}
            >
              {answered && <span className="mt-0.5 shrink-0 text-base">{icon}</span>}
              <div>
                <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">{opt.japanese}</p>
                <p className="text-xs text-red-500">{opt.romaji}</p>
                {answered && (
                  <p className="mt-1 text-xs text-gray-500 dark:text-gray-400 italic leading-relaxed">{opt.english}</p>
                )}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
