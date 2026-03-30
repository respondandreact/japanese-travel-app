import { useEffect, useRef, useState } from 'react'
import type { Dialogue, DialogueUserTurn } from '../../types'
import NPCBubble from './NPCBubble'
import ResponsePicker, { type PickedOption } from './ResponsePicker'
import UserBubble from './UserBubble'
import DialogueRecap from './DialogueRecap'

interface AnswerRecord {
  japanese: string
  romaji: string
  english: string
  correct: boolean
}

interface DialogueRunnerProps {
  dialogue: Dialogue
  onComplete: (id: string) => void
  onBack: () => void
}

export default function DialogueRunner({ dialogue, onComplete, onBack }: DialogueRunnerProps) {
  // lineIndex: how many lines of dialogue we have "revealed" so far
  const [lineIndex, setLineIndex] = useState(0)
  // userAnswers: map from user-turn index → answer record
  const [userAnswers, setUserAnswers] = useState<Map<number, AnswerRecord>>(new Map())
  const [awaitingNext, setAwaitingNext] = useState(false) // after a user picks, wait for Next
  const [complete, setComplete] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  const totalUserTurns = dialogue.lines.filter((l) => l.speaker === 'user').length
  const score = [...userAnswers.values()].filter((a) => a.correct).length

  // Current user-turn index (counts only user lines up to lineIndex)
  const currentUserTurnIdx = dialogue.lines
    .slice(0, lineIndex)
    .filter((l) => l.speaker === 'user').length

  // The current line being processed
  const currentLine = dialogue.lines[lineIndex]

  // Auto-advance NPC lines
  useEffect(() => {
    if (!currentLine || currentLine.speaker !== 'npc' || awaitingNext) return
    // NPC lines show immediately — nothing to wait for
  }, [currentLine, awaitingNext])

  // Scroll to bottom as conversation grows
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [lineIndex, userAnswers.size, awaitingNext])

  function handleUserAnswer(picked: PickedOption) {
    setUserAnswers((prev) => {
      const next = new Map(prev)
      next.set(currentUserTurnIdx, picked)
      return next
    })
    setAwaitingNext(true)
  }

  function advance() {
    setAwaitingNext(false)
    const nextIdx = lineIndex + 1
    if (nextIdx >= dialogue.lines.length) {
      setLineIndex(nextIdx)
      setComplete(true)
      onComplete(dialogue.id)
    } else {
      setLineIndex(nextIdx)
    }
  }

  if (complete) {
    return (
      <DialogueRecap
        dialogue={dialogue}
        userAnswers={userAnswers}
        score={score}
        total={totalUserTurns}
        onRestart={() => {
          setLineIndex(0)
          setUserAnswers(new Map())
          setAwaitingNext(false)
          setComplete(false)
        }}
        onBack={onBack}
      />
    )
  }

  // Build the rendered conversation: all lines up to (not including) current
  const revealedLines = dialogue.lines.slice(0, lineIndex)
  let renderedUserTurnIdx = 0

  return (
    <div>
      {/* Header */}
      <div className="mb-5 flex items-center gap-3">
        <button
          onClick={onBack}
          className="rounded-lg border border-gray-200 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50 transition-colors"
        >
          ← Back
        </button>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xl">{dialogue.emoji}</span>
            <h2 className="font-bold text-gray-800">{dialogue.title}</h2>
          </div>
          <p className="text-xs text-gray-400">{dialogue.setting}</p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-5 h-1.5 w-full overflow-hidden rounded-full bg-gray-200">
        <div
          className="h-full bg-red-500 transition-all duration-500"
          style={{ width: `${(lineIndex / dialogue.lines.length) * 100}%` }}
        />
      </div>

      {/* Conversation history */}
      <div className="mb-4 flex flex-col gap-4">
        {revealedLines.map((line, idx) => {
          if (line.speaker === 'npc') {
            return <NPCBubble key={idx} line={line} />
          }
          const answer = userAnswers.get(renderedUserTurnIdx)
          renderedUserTurnIdx++
          if (!answer) return null
          return (
            <UserBubble
              key={idx}
              japanese={answer.japanese}
              romaji={answer.romaji}
              english={answer.english}
              correct={answer.correct}
            />
          )
        })}
      </div>

      {/* Active line */}
      {currentLine && (
        <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4">
          {currentLine.speaker === 'npc' ? (
            <div className="flex flex-col gap-3">
              <NPCBubble line={currentLine} isNew />
              <button
                onClick={() => setLineIndex((i) => i + 1)}
                className="self-end rounded-xl bg-red-600 px-5 py-2 text-sm font-semibold text-white hover:bg-red-700 transition-colors"
              >
                Continue →
              </button>
            </div>
          ) : (
            <>
              {!awaitingNext ? (
                <ResponsePicker
                  turn={currentLine as DialogueUserTurn}
                  onAnswer={handleUserAnswer}
                />
              ) : (
                <div className="flex flex-col gap-3">
                  {/* Show what was chosen (already recorded) */}
                  {userAnswers.has(currentUserTurnIdx) && (() => {
                    const ans = userAnswers.get(currentUserTurnIdx)!
                    return (
                      <div
                        className={`rounded-xl border-2 p-3.5 ${
                          ans.correct ? 'border-green-400 bg-green-50' : 'border-red-300 bg-red-50'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span>{ans.correct ? '✓' : '✗'}</span>
                          <p className="text-sm font-semibold text-gray-800">{ans.japanese}</p>
                        </div>
                        <p className="mt-0.5 text-xs text-red-500">{ans.romaji}</p>
                        {!ans.correct && (
                          <div className="mt-2 text-xs text-gray-600">
                            <span className="font-medium">Correct: </span>
                            {(currentLine as DialogueUserTurn).correct.japanese} —{' '}
                            {(currentLine as DialogueUserTurn).correct.english}
                          </div>
                        )}
                      </div>
                    )
                  })()}
                  <button
                    onClick={advance}
                    className="self-end rounded-xl bg-red-600 px-5 py-2 text-sm font-semibold text-white hover:bg-red-700 transition-colors"
                  >
                    {lineIndex + 1 >= dialogue.lines.length ? 'See recap →' : 'Next →'}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  )
}
