import type { Dialogue, DialogueUserTurn } from '../../types'
import SpeakerButton from '../SpeakerButton'

interface DialogueRecapProps {
  dialogue: Dialogue
  userAnswers: Map<number, { japanese: string; romaji: string; english: string; correct: boolean }>
  score: number
  total: number
  onRestart: () => void
  onBack: () => void
}

export default function DialogueRecap({
  dialogue, userAnswers, score, total, onRestart, onBack,
}: DialogueRecapProps) {
  const pct = total === 0 ? 0 : Math.round((score / total) * 100)
  let userTurnIdx = 0

  return (
    <div>
      {/* Score header */}
      <div className="mb-6 rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm dark:border-gray-700 dark:bg-gray-900">
        <div className="mb-2 text-4xl">{pct === 100 ? '🎉' : pct >= 66 ? '👍' : '📚'}</div>
        <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100">{dialogue.title} — Complete!</h3>
        <p className="mt-1 text-gray-500 dark:text-gray-400">
          You got{' '}
          <span className="font-semibold text-gray-800 dark:text-gray-200">{score}/{total}</span> responses correct
          ({pct}%)
        </p>
      </div>

      {/* Cultural note */}
      <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-800 dark:bg-amber-950">
        <div className="mb-2 flex items-center gap-2">
          <span className="text-lg">🏮</span>
          <p className="text-sm font-semibold text-amber-800 dark:text-amber-300">Cultural context</p>
        </div>
        <p className="text-sm leading-relaxed text-amber-900 dark:text-amber-200">{dialogue.culturalNote}</p>
      </div>

      {/* Full conversation transcript */}
      <div className="mb-6 rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden dark:border-gray-700 dark:bg-gray-900">
        <div className="border-b border-gray-100 px-5 py-3 dark:border-gray-800">
          <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">Full conversation</p>
          <p className="text-xs text-gray-400 dark:text-gray-500">{dialogue.setting}</p>
        </div>
        <div className="divide-y divide-gray-50 dark:divide-gray-800">
          {dialogue.lines.map((line, idx) => {
            if (line.speaker === 'npc') {
              return (
                <div key={idx} className="flex gap-3 px-5 py-3">
                  <span className="mt-0.5 text-lg shrink-0">🗣️</span>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{line.japanese}</p>
                      <SpeakerButton text={line.japanese} compact />
                    </div>
                    <p className="text-xs text-red-500">{line.romaji}</p>
                    <p className="mt-0.5 text-xs italic text-gray-500 dark:text-gray-400">{line.english}</p>
                  </div>
                </div>
              )
            }
            // user turn
            const userTurn = line as DialogueUserTurn
            const answer = userAnswers.get(userTurnIdx)
            userTurnIdx++
            return (
              <div
                key={idx}
                className={`flex gap-3 px-5 py-3 ${answer?.correct ? 'bg-green-50 dark:bg-green-950/40' : 'bg-orange-50 dark:bg-orange-950/40'}`}
              >
                <span className="mt-0.5 text-lg shrink-0">🧑</span>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                          {answer?.japanese ?? userTurn.correct.japanese}
                        </p>
                        <SpeakerButton text={answer?.japanese ?? userTurn.correct.japanese} compact />
                      </div>
                      <p className="text-xs text-red-500">
                        {answer?.romaji ?? userTurn.correct.romaji}
                      </p>
                      <p className="mt-0.5 text-xs italic text-gray-500 dark:text-gray-400">
                        {answer?.english ?? userTurn.correct.english}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${
                        answer?.correct
                          ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                          : 'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300'
                      }`}
                    >
                      {answer?.correct ? '✓ correct' : '✗ missed'}
                    </span>
                  </div>
                  {!answer?.correct && (
                    <div className="mt-2 flex items-center gap-1.5 rounded-lg bg-white px-3 py-2 text-xs text-gray-500 border border-gray-200 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400">
                      <span className="font-medium text-gray-700 dark:text-gray-300">Correct: </span>
                      <span>{userTurn.correct.japanese}</span>
                      <SpeakerButton text={userTurn.correct.japanese} compact />
                      <span>— {userTurn.correct.english}</span>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button
          onClick={onRestart}
          className="flex-1 rounded-xl bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-700 transition-colors"
        >
          Try again
        </button>
        <button
          onClick={onBack}
          className="flex-1 rounded-xl border border-gray-300 py-3 font-semibold text-gray-700 hover:bg-gray-50 transition-colors dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
        >
          All scenarios
        </button>
      </div>
    </div>
  )
}
