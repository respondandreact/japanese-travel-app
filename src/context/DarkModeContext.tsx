import { createContext, useCallback, useContext, useEffect, useState } from 'react'

interface DarkModeContextValue {
  dark: boolean
  toggle: () => void
}

const DarkModeContext = createContext<DarkModeContextValue | null>(null)

function getInitial(): boolean {
  try {
    const stored = localStorage.getItem('dark-mode')
    if (stored !== null) return stored === 'true'
  } catch { /* ignore */ }
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

// Apply synchronously before first render (belt-and-suspenders alongside index.html script)
const initialDark = getInitial()
document.documentElement.classList.toggle('dark', initialDark)

export function DarkModeProvider({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState<boolean>(() => initialDark)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    try { localStorage.setItem('dark-mode', String(dark)) } catch { /* ignore */ }
  }, [dark])

  const toggle = useCallback(() => setDark((v) => !v), [])

  return (
    <DarkModeContext.Provider value={{ dark, toggle }}>
      {children}
    </DarkModeContext.Provider>
  )
}

export function useDarkMode(): DarkModeContextValue {
  const ctx = useContext(DarkModeContext)
  if (!ctx) throw new Error('useDarkMode must be inside DarkModeProvider')
  return ctx
}
