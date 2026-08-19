export function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-white text-slate-500">
      <div className="max-w-7xl mx-auto px-4 py-11 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="text-slate-900 font-extrabold text-lg mb-2">🏸 Pro<span className="text-primary-600">Venue</span></div>
          <p className="text-sm leading-6 text-slate-500">Đặt sân thể thao nhanh chóng, minh bạch và tiện lợi.</p>
        </div>
        <div>
          <div className="font-bold text-slate-800 mb-3">Khám phá</div>
          <ul className="space-y-2.5 text-sm">
            <li>Tìm sân</li>
            <li>Ưu đãi</li>
            <li>Trở thành đối tác</li>
          </ul>
        </div>
        <div>
          <div className="font-bold text-slate-800 mb-3">Hỗ trợ</div>
          <ul className="space-y-2.5 text-sm">
            <li>Trung tâm trợ giúp</li>
            <li>Liên hệ</li>
            <li>Điều khoản</li>
          </ul>
        </div>
        <div>
          <div className="font-bold text-slate-800 mb-3">Kết nối</div>
          <ul className="space-y-2.5 text-sm">
            <li>Facebook</li>
            <li>Instagram</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200 text-center text-xs text-slate-400 py-4">
        © 2026 ProVenue Marketplace. All rights reserved.
      </div>
    </footer>
  )
}
