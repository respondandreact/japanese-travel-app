import { useState } from 'react'
import { dialogues } from '../data/dialogues'
import type { Dialogue } from '../types'
import DialogueSelector from '../components/dialogue/DialogueSelector'
import DialogueRunner from '../components/dialogue/DialogueRunner'

const STORAGE_KEY = 'dialogue-completed'

function loadCompleted(): Set<string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? new Set(JSON.parse(raw) as string[]) : new Set()
  } catch { return new Set() }
}

function saveCompleted(ids: Set<string>) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...ids])) } catch { /* ignore */ }
}

export default function DialoguePage() {
  const [active, setActive] = useState<Dialogue | null>(null)
  const [completed, setCompleted] = useState<Set<string>>(() => loadCompleted())

  function handleComplete(id: string) {
    setCompleted((prev) => {
      const next = new Set(prev)
      next.add(id)
      saveCompleted(next)
      return next
    })
  }

  if (active) {
    return (
      <DialogueRunner
        dialogue={active}
        onComplete={handleComplete}
        onBack={() => setActive(null)}
      />
    )
  }

  return (
    <DialogueSelector
      dialogues={dialogues}
      completedIds={completed}
      onSelect={setActive}
    />
  )
}
