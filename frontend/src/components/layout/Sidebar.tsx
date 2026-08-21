import { NavLink } from 'react-router-dom'

interface SidebarProps {
  items: { label: string; path: string; icon: string }[]
}

export function Sidebar({ items }: SidebarProps) {
  return (
    <aside className="w-full border-b border-slate-200 bg-white md:sticky md:top-0 md:h-screen md:w-64 md:border-b-0 md:border-r">
      <div className="flex h-16 items-center border-b border-slate-100 px-4 text-lg font-extrabold text-primary-700 md:px-6">
        <span aria-hidden="true" className="mr-2 grid h-7 w-7 place-items-center rounded-md bg-primary-600 text-[10px] font-black text-white">SB</span> SportBooking
      </div>
      <details className="group px-4 py-3 md:hidden">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-lg bg-slate-50 px-3 text-sm font-bold text-slate-700">Mở menu <span aria-hidden="true" className="text-primary-700 group-open:rotate-180">⌄</span></summary>
        <nav className="space-y-1 pt-2">
          {items.map((item) => <NavLink key={item.path} to={item.path} className={({ isActive }) => `flex min-h-11 items-center gap-3 rounded-control px-4 py-2.5 text-sm font-medium ${isActive ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-50'}`}><span aria-hidden="true">{item.icon}</span>{item.label}</NavLink>)}
        </nav>
      </details>
      <nav className="hidden space-y-1 p-4 md:block">
        {items.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2.5 rounded-control text-sm font-medium transition-colors ${
                isActive ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-50'
              }`
            }
          >
            <span>{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}