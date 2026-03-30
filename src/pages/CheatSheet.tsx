import { useState } from 'react'
import { cheatSheet } from '../data/cheatsheet'
import type { CheatPhrase } from '../data/cheatsheet'
import { useTTSContext } from '../context/TTSContext'
import SpeakerButton from '../components/SpeakerButton'

// ── Copy button ───────────────────────────────────────────────────────────────

function CopyButton({ phrase }: { phrase: CheatPhrase }) {
  const [copied, setCopied] = useState(false)

  function copy() {
    const text = `${phrase.japanese}\n${phrase.romaji}\n${phrase.english}`
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <button
      onClick={copy}
      title="Copy to clipboard"
      className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all duration-200 ${
        copied
          ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-700 dark:bg-emerald-950 dark:text-emerald-400'
          : 'border-gray-200 bg-white text-gray-500 hover:border-gray-300 hover:text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:border-gray-600 dark:hover:text-gray-200'
      }`}
    >
      {copied ? '✓ Copied' : '⎘ Copy'}
    </button>
  )
}

// ── Phrase card ───────────────────────────────────────────────────────────────

function PhraseCard({ phrase, index }: { phrase: CheatPhrase; index: number }) {
  const { speak } = useTTSContext()

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900">
      {/* Number + English label */}
      <div className="mb-3 flex items-start justify-between gap-2">
        <div className="flex items-start gap-2.5">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
            {index + 1}
          </span>
          <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 leading-snug">
            {phrase.english}
          </p>
        </div>
      </div>

      {/* Japanese — large and prominent */}
      <button
        onClick={() => speak(phrase.japanese)}
        className="group w-full text-left"
        title="Tap to pronounce"
      >
        <p className="font-japanese text-2xl font-bold leading-snug text-gray-900 dark:text-gray-50 sm:text-3xl group-active:opacity-70 transition-opacity">
          {phrase.japanese}
        </p>
      </button>

      {/* Romaji */}
      <p className="mt-2 text-base font-medium text-rose-600 dark:text-rose-400">
        {phrase.romaji}
      </p>

      {/* Phonetic guide */}
      <p className="mt-0.5 font-mono text-xs text-gray-400 dark:text-gray-500">
        {phrase.audioPhonetic}
      </p>

      {/* Note */}
      {phrase.note && (
        <p className="mt-2 rounded-lg bg-amber-50 px-3 py-1.5 text-xs leading-relaxed text-amber-800 dark:bg-amber-950 dark:text-amber-300">
          💡 {phrase.note}
        </p>
      )}

      {/* Actions */}
      <div className="mt-4 flex items-center gap-2">
        <SpeakerButton text={phrase.japanese} />
        <CopyButton phrase={phrase} />
      </div>
    </div>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function CheatSheet() {
  const [activeId, setActiveId] = useState(cheatSheet[0].id)
  const active = cheatSheet.find((c) => c.id === activeId)!

  return (
    <div className="mx-auto max-w-2xl">
      {/* Header */}
      <div className="mb-5">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-50">Cheat Sheet</h2>
        <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">
          Quick reference — tap any phrase to hear it, copy to show your phone.
        </p>
      </div>

      {/* Category tabs — scrollable on mobile */}
      <div className="mb-6 -mx-4 px-4 overflow-x-auto">
        <div className="flex gap-2 pb-1" style={{ width: 'max-content' }}>
          {cheatSheet.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveId(cat.id)}
              className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                activeId === cat.id
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-white border border-gray-200 text-gray-600 hover:border-indigo-300 hover:text-indigo-600 dark:bg-gray-900 dark:border-gray-700 dark:text-gray-400 dark:hover:border-indigo-600 dark:hover:text-indigo-400'
              }`}
            >
              <span>{cat.emoji}</span>
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Active category heading */}
      <div className="mb-4 flex items-center gap-2">
        <span className="text-2xl">{active.emoji}</span>
        <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">{active.label}</h3>
        <span className="ml-auto rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-500 dark:bg-gray-800 dark:text-gray-400">
          {active.phrases.length} phrases
        </span>
      </div>

      {/* Phrase cards */}
      <div className="flex flex-col gap-4">
        {active.phrases.map((phrase, i) => (
          <PhraseCard key={i} phrase={phrase} index={i} />
        ))}
      </div>

      {/* Offline notice */}
      <p className="mt-8 text-center text-xs text-gray-400 dark:text-gray-600">
        Works offline — no internet required
      </p>
    </div>
  )
}
