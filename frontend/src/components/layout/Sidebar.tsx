import { NavLink } from 'react-router-dom'

interface SidebarProps {
  items: { label: string; path: string; icon: string }[]
}

export function Sidebar({ items }: SidebarProps) {
  return (
    <aside className="w-64 bg-white border-r border-slate-200 h-screen sticky top-0 hidden md:block">
      <div className="h-16 flex items-center px-6 font-bold text-primary-700 text-lg border-b border-slate-100">
        🏸 SportBooking
      </div>
      <nav className="p-4 space-y-1">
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