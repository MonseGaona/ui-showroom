import React from 'react'

const NAV_ITEMS = [
  { id: 'buttons', label: 'Botones' },
  { id: 'inputs', label: 'Inputs' },
  { id: 'cards', label: 'Tarjetas' },
  { id: 'modals', label: 'Modales' },
  { id: 'tabs', label: 'Tabs' },
  { id: 'accordion', label: 'Acordeón' },
  { id: 'badges', label: 'Badges' },
  { id: 'loaders', label: 'Loaders' },
  { id: 'toggle', label: 'Toggle' },
  { id: 'tooltips', label: 'Tooltips' },
]

export default function Sidebar({ activeSection, onNavigate, isOpen, onClose }) {
  const handleClick = (id) => {
    onNavigate(id)
    onClose?.()
  }

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-30 w-64 shrink-0 transform border-r border-secondary-200 bg-white pt-20 transition-transform duration-300 ease-in-out dark:border-secondary-800 dark:bg-secondary-900 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 lg:pt-6 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="Navegación de componentes"
      >
        <nav className="flex h-full flex-col gap-1 overflow-y-auto px-4 pb-6">
          <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-secondary-400 dark:text-secondary-500">
            Componentes
          </p>
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <button
                key={item.id}
                onClick={() => handleClick(item.id)}
                className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-primary-50 text-primary-700 dark:bg-primary-500/10 dark:text-primary-300'
                    : 'text-secondary-600 hover:bg-secondary-100 hover:text-secondary-900 dark:text-secondary-400 dark:hover:bg-secondary-800 dark:hover:text-white'
                }`}
                aria-current={isActive ? 'true' : 'false'}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full transition-colors ${
                    isActive ? 'bg-primary-600 dark:bg-primary-400' : 'bg-secondary-300 dark:bg-secondary-600'
                  }`}
                />
                {item.label}
              </button>
            )
          })}
        </nav>
      </aside>
    </>
  )
}

export { NAV_ITEMS }
