import { useState } from 'react'
import { lessons } from '../data'
import type { Lesson } from '../types'
import LessonSelector from '../components/LessonSelector'
import FlashCard from '../components/FlashCard'
import ProgressBar from '../components/ProgressBar'
import CompletionScreen from '../components/CompletionScreen'
import { useFlashcards } from '../hooks/useFlashcards'

function FlashcardSession({
  lesson,
  onBack,
}: {
  lesson: Lesson
  onBack: () => void
}) {
  const {
    current,
    deckSize,
    position,
    isFlipped,
    isComplete,
    sessionKnown,
    sessionAgain,
    flip,
    act,
    restart,
  } = useFlashcards(lesson.phrases, lesson.id)

  return (
    <div>
      {/* Header */}
      <div className="mb-5 flex items-center gap-3">
        <button
          onClick={onBack}
          className="rounded-lg border border-stone-200 px-3 py-1.5 text-sm text-stone-600
                     hover:bg-stone-50 transition-colors dark:border-gray-800 dark:text-stone-400
                     dark:hover:bg-gray-800"
        >
          ← Back
        </button>
        <div>
          <h2 className="font-bold text-stone-800 dark:text-stone-100">{lesson.category}</h2>
          <p className="text-xs text-stone-400 dark:text-stone-500">{lesson.description}</p>
        </div>
      </div>

      <ProgressBar
        position={position}
        total={deckSize}
        known={sessionKnown}
        again={sessionAgain}
      />

      {isComplete ? (
        <CompletionScreen
          total={deckSize}
          known={sessionKnown}
          again={sessionAgain}
          onRestartAll={() => restart('all')}
          onRestartAgain={() => restart('studyAgain')}
        />
      ) : current ? (
        <FlashCard
          key={current.id}   // remount on card change so flip state resets cleanly
          phrase={current}
          isFlipped={isFlipped}
          onFlip={flip}
          onAct={act}
        />
      ) : null}
    </div>
  )
}

export default function Lessons() {
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null)

  if (activeLesson) {
    return (
      <FlashcardSession
        lesson={activeLesson}
        onBack={() => setActiveLesson(null)}
      />
    )
  }

  return <LessonSelector lessons={lessons} onSelect={setActiveLesson} />
}
