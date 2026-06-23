import React from 'react'
import Toggle from '../Toggle/Toggle.jsx'
import { useTheme } from '../../context/ThemeContext.jsx'

export default function Header({ onMenuClick }) {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between border-b border-secondary-200 bg-white/80 px-4 py-4 backdrop-blur-md dark:border-secondary-800 dark:bg-secondary-900/80 sm:px-6">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="-ml-1 rounded-lg p-2 text-secondary-600 transition-colors hover:bg-secondary-100 dark:text-secondary-300 dark:hover:bg-secondary-800 lg:hidden"
          aria-label="Abrir menú de navegación"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        </button>
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-purple-500 text-white shadow-soft">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="7" rx="1.5" />
              <rect x="14" y="3" width="7" height="7" rx="1.5" />
              <rect x="3" y="14" width="7" height="7" rx="1.5" />
              <rect x="14" y="14" width="7" height="7" rx="1.5" />
            </svg>
          </div>
          <div className="leading-tight">
            <h1 className="text-base font-bold tracking-tight text-secondary-900 dark:text-white sm:text-lg">
              UI Showroom
            </h1>
            <p className="hidden text-xs text-secondary-500 dark:text-secondary-400 sm:block">
              React + Vite + Tailwind CSS
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span className="hidden text-sm text-secondary-500 dark:text-secondary-400 sm:inline">
          {theme === 'light' ? 'Claro' : 'Oscuro'}
        </span>
        <Toggle
          checked={theme === 'dark'}
          onChange={toggleTheme}
          ariaLabel="Cambiar entre tema claro y oscuro"
          iconOn={
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>
          }
          iconOff={
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
          }
        />
      </div>
    </header>
  )
}
