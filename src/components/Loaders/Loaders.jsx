import React from 'react'

function DotsLoader() {
  return (
    <div className="flex items-center gap-1.5" role="status" aria-label="Cargando">
      <span className="h-2.5 w-2.5 animate-bounceDot rounded-full bg-primary-600 [animation-delay:-0.32s]" />
      <span className="h-2.5 w-2.5 animate-bounceDot rounded-full bg-primary-600 [animation-delay:-0.16s]" />
      <span className="h-2.5 w-2.5 animate-bounceDot rounded-full bg-primary-600" />
    </div>
  )
}

function RingLoader() {
  return (
    <div
      className="h-9 w-9 animate-spin rounded-full border-4 border-secondary-200 border-t-primary-600 dark:border-secondary-700 dark:border-t-primary-400"
      role="status"
      aria-label="Cargando"
    />
  )
}

function PulseLoader() {
  return (
    <div className="h-9 w-9 animate-pulseSoft rounded-full bg-primary-600" role="status" aria-label="Cargando" />
  )
}

const LOADERS = [
  { Component: DotsLoader, label: 'Puntos' },
  { Component: RingLoader, label: 'Anillo' },
  { Component: PulseLoader, label: 'Pulso' },
]

export default function Loaders() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
      {LOADERS.map(({ Component, label }) => (
        <div
          key={label}
          className="flex flex-col items-center justify-center gap-4 rounded-xl bg-white p-8 shadow-soft dark:bg-secondary-800"
        >
          <Component />
          <span className="text-sm font-medium text-secondary-500 dark:text-secondary-400">
            {label}
          </span>
        </div>
      ))}
    </div>
  )
}
