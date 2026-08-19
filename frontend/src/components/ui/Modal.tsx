import type { ReactNode } from 'react'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  children: ReactNode
}

export function Modal({ isOpen, onClose, title, children }: ModalProps) {
  if (!isOpen) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/50" onClick={onClose} />
      <div className="relative bg-white rounded-card shadow-soft-md max-w-lg w-full p-6 animate-in fade-in zoom-in duration-200">
        {title && <h2 className="text-lg font-semibold text-slate-900 mb-4">{title}</h2>}
        {children}
      </div>
    </div>
  )
}