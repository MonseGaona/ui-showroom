import React from 'react'

const BADGE_VARIANTS = {
  blue: 'bg-primary-100 text-primary-700 dark:bg-primary-500/20 dark:text-primary-300',
  green: 'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300',
  red: 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300',
  yellow: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-500/20 dark:text-yellow-300',
  gray: 'bg-secondary-100 text-secondary-700 dark:bg-secondary-700/50 dark:text-secondary-300',
  purple: 'bg-purple-100 text-purple-700 dark:bg-purple/20 dark:text-purple-300',
}

export function Badge({ variant = 'gray', children, dot = false }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${BADGE_VARIANTS[variant]}`}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </span>
  )
}

export default function Badges() {
  const items = [
    { variant: 'blue', label: 'Informativo' },
    { variant: 'green', label: 'Completado' },
    { variant: 'red', label: 'Error' },
    { variant: 'yellow', label: 'Pendiente' },
    { variant: 'gray', label: 'Neutral' },
    { variant: 'purple', label: 'Beta' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h3 className="mb-3 text-sm font-semibold text-secondary-500 dark:text-secondary-400">
          Variantes de color
        </h3>
        <div className="flex flex-wrap gap-2">
          {items.map((item) => (
            <Badge key={item.variant} variant={item.variant}>
              {item.label}
            </Badge>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold text-secondary-500 dark:text-secondary-400">
          Con indicador de estado
        </h3>
        <div className="flex flex-wrap gap-2">
          <Badge variant="green" dot>En línea</Badge>
          <Badge variant="yellow" dot>Ausente</Badge>
          <Badge variant="red" dot>Desconectado</Badge>
        </div>
      </div>
    </div>
  )
}
