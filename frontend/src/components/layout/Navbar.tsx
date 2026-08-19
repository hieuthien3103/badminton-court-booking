import { Link } from 'react-router-dom'
import { Button } from '../ui/Button'

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-slate-900">
          <span className="grid size-8 place-items-center rounded-lg bg-primary-600 text-base text-white shadow-sm">🏸</span>
          Pro<span className="text-primary-600">Venue</span>
        </Link>
        <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-600">
          <Link to="/search" className="hover:text-primary-700">Tìm sân</Link>
          <Link to="/about" className="hover:text-primary-700">Giới thiệu</Link>
          <Link to="/contact" className="hover:text-primary-700">Liên hệ</Link>
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/login">
            <Button variant="ghost" size="sm">Đăng nhập</Button>
          </Link>
          <Link to="/register">
            <Button size="sm">Đăng ký</Button>
          </Link>
        </div>
      </div>
    </header>
  )
}
