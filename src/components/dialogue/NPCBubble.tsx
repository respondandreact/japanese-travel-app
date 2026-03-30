import { useState } from 'react'
import type { DialogueNPCLine } from '../../types'
import SpeakerButton from '../SpeakerButton'

interface NPCBubbleProps {
  line: DialogueNPCLine
  isNew?: boolean
}

export default function NPCBubble({ line }: NPCBubbleProps) {
  const [showTranslation, setShowTranslation] = useState(false)

  return (
    <div className="flex items-start gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-100 text-lg dark:bg-red-950">
        🗣️
      </div>
      <div className="max-w-xs rounded-2xl rounded-tl-sm bg-white px-4 py-3 shadow-sm border border-gray-200 dark:bg-gray-800 dark:border-gray-700">
        <div className="flex items-start gap-1.5">
          <p className="flex-1 text-base font-medium text-gray-900 dark:text-gray-100">{line.japanese}</p>
          <SpeakerButton text={line.japanese} compact />
        </div>
        <p className="mt-0.5 text-xs text-red-500">{line.romaji}</p>
        {showTranslation ? (
          <p className="mt-1.5 text-xs text-gray-500 dark:text-gray-400 italic">{line.english}</p>
        ) : (
          <button
            onClick={() => setShowTranslation(true)}
            className="mt-1.5 text-xs text-gray-400 underline underline-offset-2 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300"
          >
            Show translation
          </button>
        )}
      </div>
    </div>
  )
}
