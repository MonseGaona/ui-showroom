import React, { useState } from 'react'

const POSITION_CLASSES = {
  top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
  bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
  left: 'right-full top-1/2 -translate-y-1/2 mr-2',
  right: 'left-full top-1/2 -translate-y-1/2 ml-2',
}

function Tooltip({ text, position = 'top', children }) {
  const [visible, setVisible] = useState(false)

  return (
    <span
      className="relative inline-flex"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
    >
      {children}
      <span
        role="tooltip"
        className={`pointer-events-none absolute z-20 whitespace-nowrap rounded-md bg-secondary-900 px-2.5 py-1.5 text-xs font-medium text-white shadow-soft-lg transition-all duration-200 ease-in-out dark:bg-secondary-700 ${
          POSITION_CLASSES[position]
        } ${visible ? 'visible opacity-100' : 'invisible opacity-0'}`}
      >
        {text}
      </span>
    </span>
  )
}

export default function Tooltips() {
  return (
    <div className="grid grid-cols-2 gap-8 py-10 sm:grid-cols-4">
      {['top', 'bottom', 'left', 'right'].map((position) => (
        <div key={position} className="flex flex-col items-center gap-3">
          <Tooltip text={`Posición: ${position}`} position={position}>
            <button
              className="rounded-lg border border-secondary-300 bg-white px-4 py-2 text-sm font-medium text-secondary-700 transition-colors hover:bg-secondary-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:border-secondary-600 dark:bg-secondary-800 dark:text-secondary-200 dark:hover:bg-secondary-700"
              aria-label={`Botón con tooltip en posición ${position}`}
            >
              Hover
            </button>
          </Tooltip>
          <span className="text-xs capitalize text-secondary-400 dark:text-secondary-500">{position}</span>
        </div>
      ))}
    </div>
  )
}
