import React, { useState } from 'react'

const VARIANT_CLASSES = {
  primary:
    'bg-primary-600 text-white hover:bg-primary-700 active:bg-primary-800 disabled:bg-primary-300',
  secondary:
    'bg-secondary-600 text-white hover:bg-secondary-700 active:bg-secondary-800 disabled:bg-secondary-300',
  outline:
    'border-2 border-primary-600 text-primary-600 hover:bg-primary-50 active:bg-primary-100 disabled:border-secondary-300 disabled:text-secondary-300 dark:hover:bg-primary-500/10 dark:active:bg-primary-500/20',
  ghost:
    'text-secondary-700 hover:bg-secondary-100 active:bg-secondary-200 disabled:text-secondary-300 dark:text-secondary-200 dark:hover:bg-secondary-800 dark:active:bg-secondary-700',
  danger:
    'bg-danger text-white hover:bg-red-600 active:bg-red-700 disabled:bg-red-300',
}

const SIZE_CLASSES = {
  sm: 'px-3 py-1.5 text-xs gap-1.5',
  md: 'px-4 py-2.5 text-sm gap-2',
  lg: 'px-6 py-3 text-base gap-2.5',
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  children,
  className = '',
  ...props
}) {
  return (
    <button
      className={`inline-flex items-center justify-center rounded-lg font-semibold shadow-soft transition-all duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:shadow-none dark:focus-visible:ring-offset-secondary-900 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <svg
          className="h-4 w-4 animate-spin"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-90" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      )}
      {children}
    </button>
  )
}

export default function Buttons() {
  const [loadingMap, setLoadingMap] = useState({})

  const simulateLoading = (key) => {
    setLoadingMap((prev) => ({ ...prev, [key]: true }))
    setTimeout(() => setLoadingMap((prev) => ({ ...prev, [key]: false })), 1600)
  }

  const variants = ['primary', 'secondary', 'outline', 'ghost', 'danger']
  const sizes = ['sm', 'md', 'lg']

  return (
    <div className="space-y-8">
      <div>
        <h3 className="mb-3 text-sm font-semibold text-secondary-500 dark:text-secondary-400">
          Variantes
        </h3>
        <div className="flex flex-wrap items-center gap-3">
          {variants.map((variant) => (
            <Button key={variant} variant={variant}>
              {variant.charAt(0).toUpperCase() + variant.slice(1)}
            </Button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold text-secondary-500 dark:text-secondary-400">
          Tamaños
        </h3>
        <div className="flex flex-wrap items-center gap-3">
          {sizes.map((size) => (
            <Button key={size} variant="primary" size={size}>
              Botón {size}
            </Button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold text-secondary-500 dark:text-secondary-400">
          Estados
        </h3>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary" disabled>
            Deshabilitado
          </Button>
          <Button
            variant="primary"
            loading={!!loadingMap.demo}
            onClick={() => simulateLoading('demo')}
          >
            {loadingMap.demo ? 'Cargando...' : 'Click para cargar'}
          </Button>
          <Button variant="outline" className="hover:scale-[1.03] active:scale-[0.98]">
            Hover / Active
          </Button>
        </div>
      </div>
    </div>
  )
}
