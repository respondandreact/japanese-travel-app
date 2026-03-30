import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useDarkMode } from '../context/DarkModeContext'
import TTSSettingsPopover from './TTSSettingsPopover'

const navItems = [
  { to: '/',            label: 'Home',       emoji: '🏠' },
  { to: '/lessons',     label: 'Lessons',    emoji: '📚' },
  { to: '/dialogue',    label: 'Dialogue',   emoji: '💬' },
  { to: '/practice',    label: 'Practice',   emoji: '✏️' },
  { to: '/review',      label: 'Review',     emoji: '🔁' },
  { to: '/cheatsheet',  label: 'Cheat Sheet', emoji: '📋' },
]

function DarkToggle() {
  const { dark, toggle } = useDarkMode()
  return (
    <button
      onClick={toggle}
      title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="flex h-8 w-8 items-center justify-center rounded-full text-base
                 text-stone-500 hover:bg-stone-100 hover:text-stone-800
                 dark:text-stone-400 dark:hover:bg-gray-800 dark:hover:text-stone-100
                 transition-colors"
    >
      {dark ? '☀️' : '🌙'}
    </button>
  )
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-40 border-b border-stone-200 bg-white/90 backdrop-blur-sm
                    dark:border-gray-800 dark:bg-gray-900/90">
      <div className="mx-auto max-w-4xl px-4">
        <div className="flex h-14 items-center justify-between">

          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2 select-none">
            <span className="text-xl">⛩️</span>
            <span className="text-base font-bold tracking-tight text-indigo-700 dark:text-indigo-400">
              日本語 Travel
            </span>
          </NavLink>

          {/* Desktop nav */}
          <ul className="hidden items-center gap-1 md:flex">
            {navItems.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                        : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-gray-800 dark:hover:text-stone-100'
                    }`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Right controls */}
          <div className="flex items-center gap-1">
            <DarkToggle />
            <TTSSettingsPopover />
            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="ml-1 flex h-8 w-8 items-center justify-center rounded-full
                         text-stone-500 hover:bg-stone-100 dark:text-stone-400 dark:hover:bg-gray-800
                         transition-colors md:hidden"
              aria-label="Toggle menu"
            >
              {menuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="animate-slide-down border-t border-stone-100 py-3 dark:border-gray-800 md:hidden">
            <ul className="flex flex-col gap-0.5">
              {navItems.map(({ to, label, emoji }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end={to === '/'}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                          : 'text-stone-600 hover:bg-stone-100 dark:text-stone-400 dark:hover:bg-gray-800 dark:hover:text-stone-100'
                      }`
                    }
                  >
                    <span className="text-base">{emoji}</span>
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </nav>
  )
}
