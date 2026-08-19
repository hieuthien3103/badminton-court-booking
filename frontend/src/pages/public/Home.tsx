import { Navbar } from '../../components/layout/Navbar'
import { Footer } from '../../components/layout/Footer'
import { VenueCard } from '../../features/venue/VenueCard'
import { venues } from '../../mocks/venues'
import { Link } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { sports } from '../../config/sports'

export function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 w-full">
        <section className="border-b border-slate-200 bg-gradient-to-br from-primary-50 via-white to-amber-50/60">
          <div className="max-w-7xl mx-auto grid gap-10 px-4 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-20">
            <div className="flex flex-col justify-center">
              <p className="mb-4 inline-flex w-fit rounded-full border border-primary-200 bg-white px-3 py-1 text-xs font-bold text-primary-700">ĐẶT SÂN TRỰC TUYẾN</p>
              <h1 className="max-w-xl text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
                Đặt sân thể thao <span className="text-primary-600">dễ dàng hơn</span>
              </h1>
              <p className="mt-5 max-w-lg text-base leading-7 text-slate-600">Khám phá sân chất lượng, kiểm tra lịch trống và hoàn tất đặt sân chỉ trong vài phút.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/search"><Button size="lg">Tìm sân ngay →</Button></Link>
                <Link to="/about"><Button variant="outline" size="lg">Tìm hiểu thêm</Button></Link>
              </div>
              <div className="mt-9 flex gap-7 text-sm">
                <div><strong className="block text-xl text-slate-900">100+</strong><span className="text-slate-500">Sân đối tác</span></div>
                <div><strong className="block text-xl text-slate-900">24/7</strong><span className="text-slate-500">Đặt sân linh hoạt</span></div>
                <div><strong className="block text-xl text-slate-900">4.8/5</strong><span className="text-slate-500">Khách hàng tin dùng</span></div>
              </div>
            </div>
            <div className="relative min-h-72 overflow-hidden rounded-2xl border border-white/70 shadow-xl shadow-primary-950/10">
              <img className="absolute inset-0 h-full w-full object-cover" src="https://images.unsplash.com/photo-1613918431703-aa50889e3b40?w=1200" alt="Sân cầu lông ProVenue" />
              <div className="absolute inset-x-5 bottom-5 rounded-xl border border-white/40 bg-white/90 p-4 backdrop-blur">
                <p className="text-xs font-bold uppercase tracking-wide text-primary-700">Sân nổi bật hôm nay</p>
                <p className="mt-1 font-bold text-slate-900">Premium Arena District 2</p>
                <p className="mt-1 text-sm text-slate-500">Hồ Chí Minh · Từ 80.000đ/giờ</p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-200 bg-white">
          <div className="max-w-7xl mx-auto px-4 py-7">
            <p className="mb-4 text-center text-sm font-bold text-slate-700">Bạn muốn chơi môn nào?</p>
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
              {sports.map((sport) => (
                <Link key={sport.id} to={`/search?sport=${sport.id}`} className="group rounded-xl border border-slate-200 bg-slate-50 px-3 py-4 text-center transition hover:-translate-y-0.5 hover:border-primary-300 hover:bg-primary-50">
                  <span className="block text-2xl transition group-hover:scale-110">{sport.icon}</span>
                  <span className="mt-2 block text-xs font-bold text-slate-700">{sport.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 py-14 md:py-16">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-primary-700">Khám phá ngay</p>
              <h2 className="mt-1 text-2xl font-extrabold text-slate-900">Sân nổi bật</h2>
            </div>
            <Link to="/search" className="text-sm font-bold text-primary-700 hover:text-primary-800">Xem tất cả sân →</Link>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {venues.slice(0, 6).map((v) => (
              <VenueCard key={v.id} venue={v} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
