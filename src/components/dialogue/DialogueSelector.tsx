import type { Dialogue } from '../../types'

interface DialogueSelectorProps {
  dialogues: Dialogue[]
  completedIds: Set<string>
  onSelect: (d: Dialogue) => void
}

export default function DialogueSelector({ dialogues, completedIds, onSelect }: DialogueSelectorProps) {
  const userTurns = (d: Dialogue) => d.lines.filter((l) => l.speaker === 'user').length

  return (
    <div>
      <h2 className="mb-1 text-2xl font-bold text-gray-800">Dialogue</h2>
      <p className="mb-6 text-gray-500">
        Practice real conversations. Choose a scenario and pick the right response at each turn.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {dialogues.map((d) => {
          const done = completedIds.has(d.id)
          return (
            <button
              key={d.id}
              onClick={() => onSelect(d)}
              className="flex items-start gap-4 rounded-2xl border bg-white p-5 text-left shadow-sm transition-all hover:shadow-md hover:border-red-300"
            >
              <span className="mt-0.5 text-3xl">{d.emoji}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-gray-800">{d.title}</p>
                  {done && (
                    <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">
                      ✓ Done
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-sm text-gray-500 line-clamp-2">{d.scenario}</p>
                <div className="mt-2 flex items-center gap-3 text-xs text-gray-400">
                  <span>📍 {d.setting.split(',')[0]}</span>
                  <span>·</span>
                  <span>{userTurns(d)} your turns</span>
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
