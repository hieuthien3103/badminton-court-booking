import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-white text-slate-500">
      <div className="max-w-7xl mx-auto px-4 py-11 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <Link to="/" className="mb-2 inline-flex items-center gap-2 text-lg font-extrabold text-slate-900"><span aria-hidden="true" className="grid h-7 w-7 place-items-center rounded-md bg-primary-600 text-[10px] font-black text-white">PV</span>Pro<span className="text-primary-600">Venue</span></Link>
          <p className="text-sm leading-6 text-slate-500">Đặt sân thể thao nhanh chóng, minh bạch và tiện lợi.</p>
        </div>
        <div>
          <div className="font-bold text-slate-800 mb-3">Khám phá</div>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/search" className="hover:text-primary-700">Tìm sân</Link></li>
            <li><Link to="/about" className="hover:text-primary-700">Ưu đãi</Link></li>
            <li><Link to="/contact" className="hover:text-primary-700">Trở thành đối tác</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-bold text-slate-800 mb-3">Hỗ trợ</div>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/contact" className="hover:text-primary-700">Trung tâm trợ giúp</Link></li>
            <li><Link to="/contact" className="hover:text-primary-700">Liên hệ</Link></li>
            <li><Link to="/about" className="hover:text-primary-700">Điều khoản</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-bold text-slate-800 mb-3">Kết nối</div>
          <ul className="space-y-2.5 text-sm">
            <li><a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-primary-700">Facebook</a></li>
            <li><a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-primary-700">Instagram</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200 text-center text-xs text-slate-400 py-4">
        © 2026 ProVenue Marketplace. All rights reserved.
      </div>
    </footer>
  )
}
