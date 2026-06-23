import React, { useState } from 'react'

function FieldWrapper({ label, helperText, error, success, children, id }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-secondary-700 dark:text-secondary-300">
        {label}
      </label>
      {children}
      {error && (
        <p className="flex items-center gap-1 text-xs font-medium text-danger" role="alert">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          {error}
        </p>
      )}
      {success && !error && (
        <p className="flex items-center gap-1 text-xs font-medium text-success">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 6L9 17l-5-5" />
          </svg>
          {success}
        </p>
      )}
      {helperText && !error && !success && (
        <p className="text-xs text-secondary-400 dark:text-secondary-500">{helperText}</p>
      )}
    </div>
  )
}

const baseInput =
  'w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-secondary-900 placeholder:text-secondary-400 transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-0 disabled:cursor-not-allowed disabled:bg-secondary-100 disabled:text-secondary-400 dark:bg-secondary-800 dark:text-white dark:placeholder:text-secondary-500 dark:disabled:bg-secondary-900'

export default function Inputs() {
  const [email, setEmail] = useState('correo@invalido')
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
      <FieldWrapper label="Nombre completo" id="input-text" helperText="Tal como aparece en tu documento.">
        <input
          id="input-text"
          type="text"
          placeholder="Ej. Ana García"
          className={`${baseInput} border-secondary-300 focus:border-primary-500 focus:ring-primary-500/30 dark:border-secondary-700`}
        />
      </FieldWrapper>

      <FieldWrapper
        label="Correo electrónico"
        id="input-email"
        error={!email.includes('@') || !email.includes('.') ? 'Ingresa un correo válido.' : ''}
      >
        <div className="relative">
          <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-secondary-400">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
          </span>
          <input
            id="input-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`${baseInput} pl-9 border-danger focus:border-danger focus:ring-danger/30`}
          />
        </div>
      </FieldWrapper>

      <FieldWrapper label="Contraseña" id="input-password" helperText="Mínimo 8 caracteres.">
        <div className="relative">
          <input
            id="input-password"
            type={showPassword ? 'text' : 'password'}
            placeholder="••••••••"
            defaultValue="supersecreta123"
            className={`${baseInput} pr-10 border-secondary-300 focus:border-primary-500 focus:ring-primary-500/30 dark:border-secondary-700`}
          />
          <button
            type="button"
            onClick={() => setShowPassword((s) => !s)}
            className="absolute inset-y-0 right-0 flex items-center pr-3 text-secondary-400 hover:text-secondary-600 dark:hover:text-secondary-200"
            aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
          >
            {showPassword ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" /><line x1="1" y1="1" x2="23" y2="23" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
              </svg>
            )}
          </button>
        </div>
      </FieldWrapper>

      <FieldWrapper label="Usuario disponible" id="input-success" success="¡Este nombre de usuario está disponible!">
        <div className="relative">
          <input
            id="input-success"
            type="text"
            defaultValue="ana_garcia_dev"
            className={`${baseInput} pr-9 border-success focus:border-success focus:ring-success/30`}
          />
          <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-success">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 6L9 17l-5-5" />
            </svg>
          </span>
        </div>
      </FieldWrapper>

      <FieldWrapper label="Campo deshabilitado" id="input-disabled">
        <input
          id="input-disabled"
          type="text"
          disabled
          value="No editable"
          className={`${baseInput} border-secondary-200 dark:border-secondary-800`}
        />
      </FieldWrapper>

      <FieldWrapper label="Buscar" id="input-search" helperText="Con icono de búsqueda.">
        <div className="relative">
          <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-secondary-400">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </span>
          <input
            id="input-search"
            type="search"
            placeholder="Buscar componentes..."
            className={`${baseInput} pl-9 border-secondary-300 focus:border-primary-500 focus:ring-primary-500/30 dark:border-secondary-700`}
          />
        </div>
      </FieldWrapper>
    </div>
  )
}
