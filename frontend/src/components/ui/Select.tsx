import type { SelectHTMLAttributes, ReactNode } from 'react'

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  children: ReactNode
}

export function Select({ label, id, className = '', children, ...props }: SelectProps) {
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-slate-700 mb-1.5">
          {label}
        </label>
      )}
      <select
        id={id}
        className={`w-full rounded-control border border-slate-300 px-4 py-2.5 text-slate-900 bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 ${className}`}
        {...props}
      >
        {children}
      </select>
    </div>
  )
}