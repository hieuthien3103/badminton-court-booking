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
    <div role="status" aria-live="polite" className={`fixed bottom-4 left-4 right-4 z-50 flex items-center justify-between gap-3 rounded-control px-4 py-3 text-white shadow-soft-md sm:bottom-6 sm:left-auto sm:right-6 ${variantClasses[variant]}`}>
      <span className="text-sm">{message}</span>
      {onClose && (
        <button type="button" aria-label="Đóng thông báo" onClick={onClose} className="inline-flex min-h-11 min-w-11 items-center justify-center text-lg text-white/80 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">×</button>
      )}
    </div>
  )
}