import React, { useState } from 'react'

const TABS = [
  {
    id: 'overview',
    label: 'Resumen',
    content:
      'Aquí se presenta una visión general del proyecto: objetivos, alcance y métricas clave de éxito.',
  },
  {
    id: 'activity',
    label: 'Actividad',
    content:
      'Registro cronológico de las últimas acciones realizadas por el equipo dentro del proyecto.',
  },
  {
    id: 'settings',
    label: 'Configuración',
    content:
      'Ajustes generales del proyecto: permisos, notificaciones e integraciones disponibles.',
  },
]

export default function Tabs() {
  const [activeTab, setActiveTab] = useState(TABS[0].id)

  const handleKeyDown = (e, index) => {
    if (e.key === 'ArrowRight') {
      const next = TABS[(index + 1) % TABS.length]
      setActiveTab(next.id)
      document.getElementById(`tab-${next.id}`)?.focus()
    } else if (e.key === 'ArrowLeft') {
      const prev = TABS[(index - 1 + TABS.length) % TABS.length]
      setActiveTab(prev.id)
      document.getElementById(`tab-${prev.id}`)?.focus()
    }
  }

  return (
    <div>
      <div role="tablist" aria-label="Secciones del proyecto" className="flex gap-1 border-b border-secondary-200 dark:border-secondary-700">
        {TABS.map((tab, index) => {
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`relative px-4 py-2.5 text-sm font-medium transition-colors duration-200 ${
                isActive
                  ? 'text-primary-600 dark:text-primary-400'
                  : 'text-secondary-500 hover:text-secondary-700 dark:text-secondary-400 dark:hover:text-secondary-200'
              }`}
            >
              {tab.label}
              {isActive && (
                <span className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-primary-600 dark:bg-primary-400" />
              )}
            </button>
          )
        })}
      </div>

      {TABS.map((tab) => (
        <div
          key={tab.id}
          id={`panel-${tab.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${tab.id}`}
          hidden={activeTab !== tab.id}
          className="animate-fadeIn p-5 text-sm text-secondary-600 dark:text-secondary-300"
        >
          {tab.content}
        </div>
      ))}
    </div>
  )
}
