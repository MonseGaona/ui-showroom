import React from 'react'

export default function Cards() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <div className="rounded-xl bg-white p-6 shadow-soft-lg transition-shadow duration-300 dark:bg-secondary-800">
        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary-100 text-primary-600 dark:bg-primary-500/20 dark:text-primary-300">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2l9 4.5v9L12 22l-9-6.5v-9L12 2z" />
          </svg>
        </div>
        <h3 className="mb-1 font-semibold text-secondary-900 dark:text-white">Con sombra</h3>
        <p className="text-sm text-secondary-500 dark:text-secondary-400">
          Usa shadow-soft-lg para una elevación suave y consistente.
        </p>
      </div>

      <div className="rounded-xl border border-secondary-200 bg-white p-6 transition-colors duration-300 dark:border-secondary-700 dark:bg-secondary-800">
        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100 text-purple-600 dark:bg-purple-500/20 dark:text-purple-300">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2" />
          </svg>
        </div>
        <h3 className="mb-1 font-semibold text-secondary-900 dark:text-white">Con borde</h3>
        <p className="text-sm text-secondary-500 dark:text-secondary-400">
          Bordes definidos en lugar de sombra, ideal para fondos claros.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl bg-white shadow-soft dark:bg-secondary-800">
        <div className="h-36 w-full bg-gradient-to-br from-primary-400 via-primary-600 to-purple-500" />
        <div className="p-6">
          <h3 className="mb-1 font-semibold text-secondary-900 dark:text-white">Con imagen</h3>
          <p className="text-sm text-secondary-500 dark:text-secondary-400">
            Encabezado visual seguido de contenido descriptivo.
          </p>
        </div>
      </div>

      <div className="cursor-pointer rounded-xl bg-white p-6 shadow-soft transition-all duration-300 ease-in-out hover:-translate-y-1.5 hover:shadow-soft-lg dark:bg-secondary-800">
        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-success/10 text-success">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />
          </svg>
        </div>
        <h3 className="mb-1 font-semibold text-secondary-900 dark:text-white">Hover elevado</h3>
        <p className="text-sm text-secondary-500 dark:text-secondary-400">
          Pasa el cursor para ver la animación de elevación.
        </p>
      </div>

      <div className="rounded-xl bg-white p-6 text-center shadow-soft dark:bg-secondary-800">
        <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary-500 to-purple-500 text-lg font-bold text-white">
          AG
        </div>
        <h3 className="font-semibold text-secondary-900 dark:text-white">Ana García</h3>
        <p className="text-sm text-secondary-500 dark:text-secondary-400">Diseñadora de producto</p>
      </div>

      <div className="rounded-xl bg-white p-6 shadow-soft dark:bg-secondary-800">
        <p className="text-sm text-secondary-500 dark:text-secondary-400">Usuarios activos</p>
        <p className="mt-1 text-3xl font-bold text-secondary-900 dark:text-white">12,480</p>
        <p className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-success">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <path d="M12 19V5M5 12l7-7 7 7" />
          </svg>
          +12.4% este mes
        </p>
      </div>
    </div>
  )
}
