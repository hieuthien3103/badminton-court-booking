import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Button } from '../ui/Button'
import { useAuth } from '../../hooks/useAuth'

export function Navbar() {
  const { user, logout } = useAuth()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 text-xl font-extrabold text-primary-700" onClick={() => setIsMenuOpen(false)}>
          <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-lg bg-primary-600 text-sm font-black text-white">SB</span>
          SportBooking
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          <NavLink to="/" end className={({ isActive }) => isActive ? 'font-bold text-primary-700' : 'hover:text-primary-700'}>Trang chủ</NavLink>
          <NavLink to="/search" className={({ isActive }) => isActive ? 'font-bold text-primary-700' : 'hover:text-primary-700'}>Tìm sân</NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? 'font-bold text-primary-700' : 'hover:text-primary-700'}>Giới thiệu</NavLink>
          <NavLink to="/contact" className={({ isActive }) => isActive ? 'font-bold text-primary-700' : 'hover:text-primary-700'}>Liên hệ</NavLink>
        </nav>

        {user ? (
          <div className="flex items-center gap-3">
            <Link
              to={user.role === 'OWNER' ? '/owner' : '/customer/profile'}
              className="flex items-center gap-2"
            >
              <div className="w-9 h-9 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-sm font-semibold">
                {user.fullName.charAt(0).toUpperCase()}
              </div>
              <span className="text-sm font-medium text-slate-700 hidden sm:inline">
                {user.fullName}
              </span>
            </Link>
            <Button variant="outline" size="sm" onClick={logout}>
              Đăng xuất
            </Button>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="ghost" size="sm">Đăng nhập</Button>
            </Link>
            <Link to="/register">
              <Button size="sm">Đăng ký</Button>
            </Link>
          </div>
        )}
        <button type="button" aria-expanded={isMenuOpen} aria-controls="mobile-navigation" onClick={() => setIsMenuOpen((open) => !open)} className="ml-3 inline-flex min-h-11 items-center rounded-lg border border-slate-200 px-3 text-sm font-bold text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 md:hidden">
          Menu
        </button>
      </div>
      {isMenuOpen && <nav id="mobile-navigation" className="border-t border-slate-100 bg-white px-4 py-3 md:hidden"><div className="mx-auto flex max-w-7xl flex-col gap-1 text-sm font-semibold text-slate-700"><NavLink to="/" end className={({ isActive }) => `rounded-lg px-3 py-3 ${isActive ? 'bg-primary-50 text-primary-700' : 'hover:bg-slate-50'}`} onClick={() => setIsMenuOpen(false)}>Trang chủ</NavLink><NavLink to="/search" className={({ isActive }) => `rounded-lg px-3 py-3 ${isActive ? 'bg-primary-50 text-primary-700' : 'hover:bg-slate-50'}`} onClick={() => setIsMenuOpen(false)}>Tìm sân</NavLink><NavLink to="/about" className={({ isActive }) => `rounded-lg px-3 py-3 ${isActive ? 'bg-primary-50 text-primary-700' : 'hover:bg-slate-50'}`} onClick={() => setIsMenuOpen(false)}>Giới thiệu</NavLink><NavLink to="/contact" className={({ isActive }) => `rounded-lg px-3 py-3 ${isActive ? 'bg-primary-50 text-primary-700' : 'hover:bg-slate-50'}`} onClick={() => setIsMenuOpen(false)}>Liên hệ</NavLink></div></nav>}
    </header>
  )
}