interface ToastProps {
  message: string
  variant?: 'success' | 'error' | 'info'
  onClose?: () => void
}

const variantClasses = {
  success: 'bg-green-600',
  error: 'bg-red-600',
  info: 'bg-slate-800',
}

export function Toast({ message, variant = 'info', onClose }: ToastProps) {
  return (
    <div className={`fixed bottom-6 right-6 z-50 text-white px-4 py-3 rounded-control shadow-soft-md flex items-center gap-3 ${variantClasses[variant]}`}>
      <span className="text-sm">{message}</span>
      {onClose && (
        <button onClick={onClose} className="text-white/80 hover:text-white">✕</button>
      )}
    </div>
  )
}