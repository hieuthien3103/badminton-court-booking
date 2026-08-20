import { Navbar } from '../../components/layout/Navbar'
import { Footer } from '../../components/layout/Footer'
import { VenueCard } from '../../features/venue/VenueCard'
import { venues } from '../../mocks/venues'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { sports } from '../../config/sports'
import { useState } from 'react'
import { ImageWithFallback } from '../../components/ui/ImageWithFallback'

export function Home() {
  const navigate = useNavigate()
  const [keyword, setKeyword] = useState('')
  const [selectedSport, setSelectedSport] = useState('all')

  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const params = new URLSearchParams()
    if (keyword.trim()) params.set('keyword', keyword.trim())
    if (selectedSport !== 'all') params.set('sport', selectedSport)
    navigate(`/search${params.toString() ? `?${params.toString()}` : ''}`)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <div className="hidden md:block"><Navbar /></div>
      <main className="flex-1 w-full">
        <section className="min-h-screen bg-slate-50 pb-24 md:hidden">
          <div className="bg-gradient-to-br from-primary-700 via-primary-600 to-primary-500 px-4 pb-7 pt-5 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="grid size-11 place-items-center rounded-full border-2 border-white/70 bg-amber-100 text-xl">🙂</div>
                <div>
                  <p className="text-xs text-primary-100">Thứ tư, 20/08/2026</p>
                  <p className="mt-0.5 text-base font-extrabold">Xin chào, bạn 👋</p>
                </div>
              </div>
              <Link to="/register" aria-label="Đăng ký tài khoản" className="grid size-10 place-items-center rounded-full bg-white/15 text-lg">♡</Link>
            </div>
            <div className="mt-6 flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 text-slate-400 shadow-lg shadow-primary-900/15">
              <span className="text-xl text-primary-600" aria-hidden="true">⌕</span>
              <form onSubmit={handleSearch} className="flex min-w-0 flex-1">
                <label className="sr-only" htmlFor="mobile-home-search">Tìm kiếm sân</label>
                <input id="mobile-home-search" value={keyword} onChange={(event) => setKeyword(event.target.value)} className="w-full bg-transparent text-sm font-medium text-slate-800 outline-none placeholder:text-slate-400" placeholder="Bạn muốn chơi ở đâu?" />
              </form>
              <button type="button" onClick={() => navigate('/search')} aria-label="Mở tìm kiếm nâng cao" className="border-l border-slate-200 pl-3 text-lg text-primary-600">☷</button>
            </div>
          </div>

          <div className="-mt-1 overflow-hidden bg-white px-4 py-4 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-extrabold text-slate-900">Môn thể thao</p>
              <Link to="/search" className="text-xs font-bold text-primary-700">Xem tất cả</Link>
            </div>
            <div className="flex gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {sports.map((sport) => (
                <Link key={sport.id} to={`/search?sport=${sport.id}`} className="flex min-w-[68px] shrink-0 flex-col items-center gap-1.5 text-center">
                  <span className="grid size-12 place-items-center rounded-xl border border-slate-200 bg-slate-50 text-2xl shadow-sm">{sport.icon}</span>
                  <span className="text-[11px] font-semibold text-slate-600">{sport.name}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="px-4 pt-5">
            <div className="relative h-40 overflow-hidden rounded-2xl bg-primary-800 shadow-lg shadow-primary-900/15">
              <ImageWithFallback className="absolute inset-0 h-full w-full object-cover opacity-70" src="https://images.unsplash.com/photo-1613918431703-aa50889e3b40?w=900" alt="Không gian sân thể thao" />
              <div className="absolute inset-0 bg-gradient-to-r from-primary-950/80 via-primary-900/30 to-transparent" />
              <div className="relative flex h-full max-w-[72%] flex-col justify-center px-5 text-white">
                <span className="mb-2 w-fit rounded-full bg-amber-300 px-2 py-1 text-[10px] font-extrabold text-amber-950">ƯU ĐÃI HÔM NAY</span>
                <h1 className="text-xl font-extrabold leading-tight">Đặt sân sớm,<br />chơi vui hơn</h1>
                <Link to="/search" className="mt-3 w-fit rounded-lg bg-white px-3 py-2 text-xs font-extrabold text-primary-700">Khám phá sân</Link>
              </div>
            </div>
          </div>

          <section className="px-4 pt-6">
            <div className="mb-3 flex items-end justify-between">
              <div><p className="text-xs font-bold uppercase tracking-wide text-primary-700">Gần bạn</p><h2 className="mt-1 text-lg font-extrabold text-slate-900">Sân nổi bật</h2></div>
              <Link to="/search" className="text-xs font-bold text-primary-700">Xem thêm →</Link>
            </div>
            <div className="grid gap-4">
              {venues.slice(0, 3).map((venue) => <VenueCard key={venue.id} venue={venue} />)}
            </div>
          </section>
        </section>

        <div className="hidden md:block">
        <section className="border-b border-slate-200 bg-gradient-to-br from-primary-50 via-white to-amber-50/60">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 sm:py-14 md:grid-cols-[1.1fr_0.9fr] md:gap-10 md:py-20">
            <div className="flex flex-col justify-center">
              <p className="mb-4 inline-flex w-fit rounded-full border border-primary-200 bg-white px-3 py-1 text-xs font-bold text-primary-700">ĐẶT SÂN TRỰC TUYẾN</p>
              <h1 className="max-w-xl text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
                Đặt sân thể thao <span className="text-primary-600">dễ dàng hơn</span>
              </h1>
              <p className="mt-5 max-w-lg text-base leading-7 text-slate-600">Khám phá sân chất lượng, kiểm tra lịch trống và hoàn tất đặt sân chỉ trong vài phút.</p>
              <div className="mt-7 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap">
                <Link to="/search"><Button className="w-full sm:w-auto" size="lg">Tìm sân ngay →</Button></Link>
                <Link to="/about"><Button className="w-full sm:w-auto" variant="outline" size="lg">Tìm hiểu thêm</Button></Link>
              </div>
              <div className="mt-8 grid grid-cols-3 gap-3 text-sm sm:flex sm:gap-7">
                <div><strong className="block text-xl text-slate-900">100+</strong><span className="text-slate-500">Sân đối tác</span></div>
                <div><strong className="block text-xl text-slate-900">24/7</strong><span className="text-slate-500">Đặt sân linh hoạt</span></div>
                <div><strong className="block text-xl text-slate-900">4.8/5</strong><span className="text-slate-500">Khách hàng tin dùng</span></div>
              </div>
            </div>
            <div className="relative min-h-56 overflow-hidden rounded-2xl border border-white/70 shadow-xl shadow-primary-950/10 sm:min-h-72">
              <ImageWithFallback className="absolute inset-0 h-full w-full object-cover" src="https://images.unsplash.com/photo-1613918431703-aa50889e3b40?w=1200" alt="Sân cầu lông ProVenue" />
              <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/40 bg-white/90 p-3 backdrop-blur sm:inset-x-5 sm:bottom-5 sm:p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-primary-700">Sân nổi bật hôm nay</p>
                <p className="mt-1 font-bold text-slate-900">Premium Arena District 2</p>
                <p className="mt-1 text-sm text-slate-500">Hồ Chí Minh · Từ 80.000đ/giờ</p>
              </div>
            </div>
          </div>
        </section>

        <section className="relative z-10 mx-auto -mt-4 max-w-5xl px-4 sm:px-6 md:-mt-5">
          <form onSubmit={handleSearch} className="grid gap-2.5 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl shadow-slate-900/10 sm:p-4 md:grid-cols-[minmax(0,1fr)_220px_auto] md:p-5">
            <label className="flex min-h-12 items-center rounded-xl border border-slate-200 bg-slate-50 px-4 focus-within:border-primary-500 focus-within:ring-2 focus-within:ring-primary-100">
              <span className="mr-3 text-lg" aria-hidden="true">⌕</span>
              <span className="sr-only">Tìm theo tên sân hoặc khu vực</span>
              <input
                value={keyword}
                onChange={(event) => setKeyword(event.target.value)}
                className="w-full bg-transparent text-sm font-medium text-slate-800 outline-none placeholder:text-slate-400"
                placeholder="Tên sân, khu vực hoặc thành phố"
              />
            </label>
            <label className="flex min-h-12 items-center rounded-xl border border-slate-200 bg-slate-50 px-3 focus-within:border-primary-500 focus-within:ring-2 focus-within:ring-primary-100">
              <span className="mr-2 text-lg" aria-hidden="true">🏸</span>
              <span className="sr-only">Chọn môn thể thao</span>
              <select value={selectedSport} onChange={(event) => setSelectedSport(event.target.value)} className="w-full bg-transparent text-sm font-semibold text-slate-700 outline-none">
                <option value="all">Tất cả môn thể thao</option>
                {sports.map((sport) => <option key={sport.id} value={sport.id}>{sport.name}</option>)}
              </select>
            </label>
            <Button type="submit" size="lg" className="min-h-12 px-7">Tìm sân ngay</Button>
          </form>
        </section>

        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-7">
            <p className="mb-4 text-center text-sm font-bold text-slate-700">Bạn muốn chơi môn nào?</p>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 md:grid-cols-6">
              {sports.map((sport) => (
                <Link key={sport.id} to={`/search?sport=${sport.id}`} className="group rounded-xl border border-slate-200 bg-slate-50 px-3 py-4 text-center transition hover:-translate-y-0.5 hover:border-primary-300 hover:bg-primary-50">
                  <span className="block text-2xl transition group-hover:scale-110">{sport.icon}</span>
                  <span className="mt-2 block text-xs font-bold text-slate-700">{sport.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 md:py-16">
          <div className="mb-6 flex items-end justify-between gap-3 md:mb-7">
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-primary-700">Khám phá ngay</p>
              <h2 className="mt-1 text-xl font-extrabold text-slate-900 sm:text-2xl">Sân nổi bật</h2>
            </div>
            <Link to="/search" className="text-sm font-bold text-primary-700 hover:text-primary-800">Xem tất cả sân →</Link>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {venues.slice(0, 6).map((v) => (
              <VenueCard key={v.id} venue={v} />
            ))}
          </div>
        </section>
        </div>
      </main>
      <div className="hidden md:block"><Footer /></div>
      <nav className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-4 border-t border-slate-200 bg-white/95 px-2 pb-[max(8px,env(safe-area-inset-bottom))] pt-2 shadow-[0_-6px_20px_rgba(15,23,42,0.08)] backdrop-blur md:hidden" aria-label="Điều hướng chính">
        <Link to="/" className="flex flex-col items-center gap-1 py-1 text-[10px] font-bold text-primary-600"><span className="text-xl">⌂</span>Trang chủ</Link>
        <Link to="/search" className="flex flex-col items-center gap-1 py-1 text-[10px] font-semibold text-slate-400"><span className="text-xl">⌕</span>Tìm sân</Link>
        <Link to="/login" className="flex flex-col items-center gap-1 py-1 text-[10px] font-semibold text-slate-400"><span className="text-xl">▣</span>Đặt lịch</Link>
        <Link to="/login" className="flex flex-col items-center gap-1 py-1 text-[10px] font-semibold text-slate-400"><span className="text-xl">♙</span>Tài khoản</Link>
      </nav>
    </div>
  )
}
