import React, { useState, useRef } from 'react'

const FAQS = [
  {
    question: '¿Qué es UI Showroom?',
    answer:
      'Es una galería de componentes de interfaz construida con React, Vite y Tailwind CSS, pensada como referencia visual para proyectos futuros.',
  },
  {
    question: '¿Puedo reutilizar estos componentes?',
    answer:
      'Sí, todos los componentes están desacoplados y documentados para que puedas copiarlos directamente en otros proyectos.',
  },
  {
    question: '¿Incluye soporte para tema oscuro?',
    answer:
      'Sí, el proyecto usa Context API junto con la estrategia "class" de Tailwind para alternar entre tema claro y oscuro, persistiendo la preferencia en localStorage.',
  },
  {
    question: '¿Es accesible?',
    answer:
      'Se incluyeron atributos ARIA, soporte de navegación por teclado y estados de foco visibles en todos los componentes interactivos.',
  },
]

function AccordionItem({ faq, isOpen, onToggle, index }) {
  const contentRef = useRef(null)

  return (
    <div className="border-b border-secondary-200 dark:border-secondary-700">
      <button
        id={`accordion-header-${index}`}
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`accordion-panel-${index}`}
        className="flex w-full items-center justify-between gap-4 py-4 text-left text-sm font-semibold text-secondary-900 transition-colors hover:text-primary-600 dark:text-white dark:hover:text-primary-400"
      >
        {faq.question}
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className={`shrink-0 transition-transform duration-300 ease-in-out ${isOpen ? 'rotate-180' : ''}`}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      <div
        id={`accordion-panel-${index}`}
        role="region"
        aria-labelledby={`accordion-header-${index}`}
        ref={contentRef}
        className="accordion-content"
        style={{
          maxHeight: isOpen ? `${contentRef.current?.scrollHeight ?? 200}px` : '0px',
          opacity: isOpen ? 1 : 0,
        }}
      >
        <p className="pb-4 text-sm text-secondary-500 dark:text-secondary-400">
          {faq.answer}
        </p>
      </div>
    </div>
  )
}

export default function Accordion() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <div className="rounded-xl bg-white px-5 shadow-soft dark:bg-secondary-800">
      {FAQS.map((faq, index) => (
        <AccordionItem
          key={index}
          index={index}
          faq={faq}
          isOpen={openIndex === index}
          onToggle={() => setOpenIndex(openIndex === index ? -1 : index)}
        />
      ))}
    </div>
  )
}
