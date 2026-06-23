import React from 'react'

export default function Toggle({
  checked = false,
  onChange,
  disabled = false,
  ariaLabel = 'Interruptor',
  iconOn = null,
  iconOff = null,
}) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      if (!disabled) onChange?.(!checked)
    }
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={() => !disabled && onChange?.(!checked)}
      onKeyDown={handleKeyDown}
      className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors duration-300 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-secondary-900 ${
        checked ? 'bg-primary-600' : 'bg-secondary-300 dark:bg-secondary-700'
      } ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
    >
      <span
        className={`flex h-5.5 w-5.5 items-center justify-center rounded-full bg-white text-secondary-700 shadow-soft transition-transform duration-300 ease-in-out ${
          checked ? 'translate-x-6' : 'translate-x-1'
        }`}
        style={{ height: '1.375rem', width: '1.375rem' }}
      >
        {checked ? iconOn : iconOff}
      </span>
    </button>
  )
}
