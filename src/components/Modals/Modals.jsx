import React, { useState } from 'react'
import Modal from './Modal.jsx'
import { Button } from '../Buttons/Buttons.jsx'

export default function Modals() {
  const [isBasicOpen, setIsBasicOpen] = useState(false)
  const [isScrollOpen, setIsScrollOpen] = useState(false)
  const [isConfirmOpen, setIsConfirmOpen] = useState(false)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <Button variant="primary" onClick={() => setIsBasicOpen(true)}>
          Abrir modal básico
        </Button>
        <Button variant="secondary" onClick={() => setIsScrollOpen(true)}>
          Modal con scroll interno
        </Button>
        <Button variant="danger" onClick={() => setIsConfirmOpen(true)}>
          Modal de confirmación
        </Button>
      </div>

      <Modal isOpen={isBasicOpen} onClose={() => setIsBasicOpen(false)} title="Modal básico">
        <p>
          Este es un modal controlado por estado de React. Se cierra con el botón de
          cerrar, haciendo click en el overlay, o presionando la tecla Escape.
        </p>
      </Modal>

      <Modal isOpen={isScrollOpen} onClose={() => setIsScrollOpen(false)} title="Términos y condiciones">
        <div className="space-y-3">
          {Array.from({ length: 10 }).map((_, i) => (
            <p key={i}>
              Sección {i + 1}: contenido de ejemplo para demostrar el scroll interno del
              modal cuando el contenido excede la altura máxima disponible.
            </p>
          ))}
        </div>
      </Modal>

      <Modal isOpen={isConfirmOpen} onClose={() => setIsConfirmOpen(false)} title="Confirmar eliminación">
        <p className="mb-5">
          ¿Estás seguro de que deseas eliminar este elemento? Esta acción no se puede
          deshacer.
        </p>
        <div className="flex justify-end gap-3">
          <Button variant="ghost" onClick={() => setIsConfirmOpen(false)}>
            Cancelar
          </Button>
          <Button variant="danger" onClick={() => setIsConfirmOpen(false)}>
            Eliminar
          </Button>
        </div>
      </Modal>
    </div>
  )
}
