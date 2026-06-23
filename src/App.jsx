import React, { useState } from 'react'
import Header from './components/Layout/Header.jsx'
import Sidebar, { NAV_ITEMS } from './components/Layout/Sidebar.jsx'
import Footer from './components/Layout/Footer.jsx'
import Buttons from './components/Buttons/Buttons.jsx'
import Inputs from './components/Inputs/Inputs.jsx'
import Cards from './components/Cards/Cards.jsx'
import Modals from './components/Modals/Modals.jsx'
import Tabs from './components/Tabs/Tabs.jsx'
import Accordion from './components/Accordion/Accordion.jsx'
import Badges from './components/Badges/Badges.jsx'
import Loaders from './components/Loaders/Loaders.jsx'
import Toggle from './components/Toggle/Toggle.jsx'
import Tooltips from './components/Tooltips/Tooltips.jsx'

const SECTIONS = [
  { id: 'buttons', title: 'Botones', description: 'Variantes, tamaños y estados interactivos.', Component: Buttons },
  { id: 'inputs', title: 'Inputs', description: 'Campos de texto con validación, iconos y estados.', Component: Inputs },
  { id: 'cards', title: 'Tarjetas', description: 'Distintos estilos de tarjetas con sombra, borde y hover.', Component: Cards },
  { id: 'modals', title: 'Modales', description: 'Diálogos controlados con overlay y animaciones.', Component: Modals },
  { id: 'tabs', title: 'Tabs', description: 'Navegación por pestañas con contenido dinámico.', Component: Tabs },
  { id: 'accordion', title: 'Acordeón', description: 'Preguntas frecuentes con expansión suave.', Component: Accordion },
  { id: 'badges', title: 'Badges', description: 'Etiquetas de estado en distintos colores.', Component: Badges },
  { id: 'loaders', title: 'Loaders', description: 'Tres estilos de indicadores de carga.', Component: Loaders },
  { id: 'toggle', title: 'Toggle', description: 'Interruptores animados, incluido el de tema.', Component: ToggleSection },
  { id: 'tooltips', title: 'Tooltips', description: 'Texto emergente en cuatro posiciones distintas.', Component: Tooltips },
]

function ToggleSection() {
  const [notifications, setNotifications] = useState(true)
  const [marketing, setMarketing] = useState(false)
  const [disabledOn, setDisabledOn] = useState(true)

  return (
    <div className="max-w-md space-y-5">
      <div className="flex items-center justify-between rounded-xl bg-white p-4 shadow-soft dark:bg-secondary-800">
        <div>
          <p className="text-sm font-medium text-secondary-900 dark:text-white">Notificaciones</p>
          <p className="text-xs text-secondary-500 dark:text-secondary-400">Recibe alertas en tiempo real.</p>
        </div>
        <Toggle checked={notifications} onChange={setNotifications} ariaLabel="Activar notificaciones" />
      </div>

      <div className="flex items-center justify-between rounded-xl bg-white p-4 shadow-soft dark:bg-secondary-800">
        <div>
          <p className="text-sm font-medium text-secondary-900 dark:text-white">Correos de marketing</p>
          <p className="text-xs text-secondary-500 dark:text-secondary-400">Promociones y novedades.</p>
        </div>
        <Toggle checked={marketing} onChange={setMarketing} ariaLabel="Activar correos de marketing" />
      </div>

      <div className="flex items-center justify-between rounded-xl bg-white p-4 shadow-soft dark:bg-secondary-800">
        <div>
          <p className="text-sm font-medium text-secondary-900 dark:text-white">Opción deshabilitada</p>
          <p className="text-xs text-secondary-500 dark:text-secondary-400">No se puede modificar.</p>
        </div>
        <Toggle checked={disabledOn} onChange={setDisabledOn} disabled ariaLabel="Opción deshabilitada" />
      </div>
    </div>
  )
}

export default function App() {
  const [activeSection, setActiveSection] = useState('buttons')
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-secondary-50 text-secondary-900 transition-colors duration-300 dark:bg-secondary-900 dark:text-secondary-100">
      <Header onMenuClick={() => setIsSidebarOpen(true)} />

      <div className="flex">
        <Sidebar
          activeSection={activeSection}
          onNavigate={setActiveSection}
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />

        <main className="min-w-0 flex-1 px-4 py-8 sm:px-8">
          <div className="mx-auto max-w-5xl space-y-16">
            {SECTIONS.filter((s) => s.id === activeSection).map(({ id, title, description, Component }) => (
              <section key={id} id={id} aria-labelledby={`${id}-heading`}>
                <div className="mb-6">
                  <h2 id={`${id}-heading`} className="text-2xl font-bold tracking-tight text-secondary-900 dark:text-white">
                    {title}
                  </h2>
                  <p className="mt-1 text-sm text-secondary-500 dark:text-secondary-400">{description}</p>
                </div>
                <Component />
              </section>
            ))}
          </div>
        </main>
      </div>

      <Footer />
    </div>
  )
}
