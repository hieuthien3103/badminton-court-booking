import type { ReactNode } from 'react'

interface DrawerProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  children: ReactNode
}

export function Drawer({ isOpen, onClose, title, children }: DrawerProps) {
  if (!isOpen) return null
  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-slate-900/50" onClick={onClose} />
      <div className="relative bg-white w-full max-w-sm h-full p-6 shadow-soft-md overflow-y-auto">
        {title && <h2 className="text-lg font-semibold text-slate-900 mb-4">{title}</h2>}
        {children}
      </div>
    </div>
  )
}