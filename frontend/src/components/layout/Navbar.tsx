import { Link, NavLink } from 'react-router-dom'
import { Button } from '../ui/Button'
import { useState } from 'react'

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [user, setUser] = useState<{ fullName?: string; role?: string } | null>(() => {
    const storedUser = localStorage.getItem('provenue_user')
    return storedUser ? JSON.parse(storedUser) : null
  })

  function handleLogout() {
    localStorage.removeItem('provenue_user')
    setUser(null)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-slate-900">
          <span className="grid size-8 place-items-center rounded-lg bg-primary-600 text-base text-white shadow-sm">🏸</span>
          Pro<span className="text-primary-600">Venue</span>
        </Link>
        <nav className="hidden items-center gap-2 text-sm font-semibold text-slate-600 md:flex">
          {[
            { to: '/', label: 'Trang chủ', end: true },
            { to: '/search', label: 'Tìm sân' },
            { to: '/about', label: 'Giới thiệu' },
            { to: '/contact', label: 'Liên hệ' },
          ].map((item) => <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => `rounded-lg px-3 py-2 transition-colors ${isActive ? 'bg-primary-50 text-primary-700' : 'hover:bg-slate-50 hover:text-primary-700'}`}>{item.label}</NavLink>)}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          {user ? <><Link to={user.role === 'OWNER' ? '/owner' : '/profile'} className="max-w-32 truncate text-sm font-semibold text-slate-600 hover:text-primary-700">{user.fullName}</Link>{user.role === 'OWNER' && <Link to="/owner"><Button variant="outline" size="sm">Quản lý sân</Button></Link>}<button type="button" onClick={handleLogout} title="Đăng xuất" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-600 shadow-sm transition hover:border-red-200 hover:bg-red-50 hover:text-red-700"><span aria-hidden="true">↪</span> Đăng xuất</button></> : <><Link to="/login"><Button variant="ghost" size="sm">Đăng nhập</Button></Link><Link to="/register"><Button size="sm">Đăng ký</Button></Link></>}
        </div>
        <button type="button" aria-label={isMenuOpen ? 'Đóng menu' : 'Mở menu'} aria-expanded={isMenuOpen} onClick={() => setIsMenuOpen((open) => !open)} className="grid size-10 place-items-center rounded-lg border border-slate-200 text-xl text-slate-700 md:hidden">
          {isMenuOpen ? '×' : '☰'}
        </button>
      </div>
      {isMenuOpen && (
        <div className="border-t border-slate-100 bg-white px-4 pb-4 pt-2 md:hidden">
          <nav className="grid gap-1 text-sm font-semibold text-slate-700">
            {[{ to: '/', label: 'Trang chủ', end: true }, { to: '/search', label: 'Tìm sân' }, { to: '/about', label: 'Giới thiệu' }, { to: '/contact', label: 'Liên hệ' }].map((item) => <NavLink key={item.to} onClick={() => setIsMenuOpen(false)} to={item.to} end={item.end} className={({ isActive }) => `rounded-lg px-3 py-3 ${isActive ? 'bg-primary-50 text-primary-700' : 'hover:bg-primary-50 hover:text-primary-700'}`}>{item.label}</NavLink>)}
          </nav>
          {user ? <div className="mt-2 border-t border-slate-100 pt-3"><button type="button" onClick={() => { handleLogout(); setIsMenuOpen(false) }} title="Đăng xuất" className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-red-100 px-3 py-3 text-sm font-bold text-red-700"><span aria-hidden="true">↪</span> Đăng xuất</button></div> : <div className="mt-2 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3"><Link onClick={() => setIsMenuOpen(false)} to="/login"><Button variant="outline" className="w-full" size="sm">Đăng nhập</Button></Link><Link onClick={() => setIsMenuOpen(false)} to="/register"><Button className="w-full" size="sm">Đăng ký</Button></Link></div>}
        </div>
      )}
    </header>
  )
}
