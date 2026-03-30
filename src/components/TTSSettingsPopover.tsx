import { useEffect, useRef, useState } from 'react'
import { useTTSContext } from '../context/TTSContext'

export default function TTSSettingsPopover() {
  const { slowMode, autoPlay, toggleSlowMode, toggleAutoPlay, isSupported, hasJaVoice, speak } =
    useTTSContext()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [open])

  if (!isSupported) return null

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        title="Audio settings"
        className={`flex h-8 w-8 items-center justify-center rounded-full text-base transition-colors ${
          open
            ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400'
            : 'text-stone-500 hover:bg-stone-100 hover:text-stone-800 dark:text-stone-400 dark:hover:bg-gray-800 dark:hover:text-stone-100'
        }`}
      >
        🔊
      </button>

      {open && (
        <div className="absolute right-0 top-10 z-50 w-64 animate-slide-down rounded-2xl
                        border border-stone-200 bg-white p-4 shadow-xl
                        dark:border-gray-800 dark:bg-gray-900">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-stone-400 dark:text-stone-500">
            Audio settings
          </p>

          {!hasJaVoice && (
            <div className="mb-3 rounded-xl bg-amber-50 px-3 py-2 text-xs text-amber-700 dark:bg-amber-950 dark:text-amber-300">
              No Japanese (ja-JP) voice found. Install one via system settings for best results.
            </div>
          )}

          <label className="flex cursor-pointer items-center justify-between gap-3 py-2">
            <div>
              <p className="text-sm font-medium text-stone-800 dark:text-stone-200">Slow mode</p>
              <p className="text-xs text-stone-400">Reads at 0.6× speed</p>
            </div>
            <Toggle checked={slowMode} onChange={toggleSlowMode} />
          </label>

          <div className="my-2 border-t border-stone-100 dark:border-gray-800" />

          <label className="flex cursor-pointer items-center justify-between gap-3 py-2">
            <div>
              <p className="text-sm font-medium text-stone-800 dark:text-stone-200">Auto-play on reveal</p>
              <p className="text-xs text-stone-400">Plays when a card flips</p>
            </div>
            <Toggle checked={autoPlay} onChange={toggleAutoPlay} />
          </label>

          <div className="my-2 border-t border-stone-100 dark:border-gray-800" />

          <button
            onClick={() => speak('おはようございます')}
            className="mt-1 w-full rounded-xl border border-stone-200 py-2 text-xs font-medium
                       text-stone-600 hover:bg-stone-50 transition-colors
                       dark:border-gray-800 dark:text-stone-300 dark:hover:bg-gray-800"
          >
            Test: おはようございます
          </button>
        </div>
      )}
    </div>
  )
}

function Toggle({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200 ${
        checked ? 'bg-indigo-500' : 'bg-stone-200 dark:bg-gray-800'
      }`}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform duration-200 ${
          checked ? 'translate-x-5' : 'translate-x-0.5'
        }`}
      />
    </button>
  )
}
