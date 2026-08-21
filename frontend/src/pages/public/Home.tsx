import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Navbar } from '../../components/layout/Navbar'
import { Footer } from '../../components/layout/Footer'
import { VenueCard } from '../../features/venue/VenueCard'
import { venues } from '../../mocks/venues'
import { Button } from '../../components/ui/Button'
import { sports } from '../../config/sports'
import { ImageWithFallback } from '../../components/ui/ImageWithFallback'

const heroImage = 'https://images.unsplash.com/photo-1613918431703-aa50889e3b40?w=1400'

export function Home() {
  const navigate = useNavigate()
  const [keyword, setKeyword] = useState('')
  const [selectedSport, setSelectedSport] = useState('all')

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const params = new URLSearchParams()
    if (keyword.trim()) params.set('keyword', keyword.trim())
    if (selectedSport !== 'all') params.set('sport', selectedSport)
    navigate(`/search${params.toString() ? `?${params.toString()}` : ''}`)
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main>
        <section className="relative isolate min-h-[600px] overflow-hidden bg-slate-950 text-white sm:min-h-[680px]">
          <ImageWithFallback src={heroImage} fallbackSrc="/images/sports-court.svg" alt="Người chơi cầu lông trên sân thể thao" className="absolute inset-0 -z-20 h-full w-full object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950 via-slate-950/75 to-primary-900/20" />
          <div className="mx-auto flex min-h-[600px] max-w-7xl items-end px-4 pb-12 pt-20 sm:min-h-[680px] sm:px-6 sm:pb-16 lg:items-center lg:pb-20">
            <div className="max-w-2xl">
              <p className="mb-5 inline-flex rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-extrabold tracking-[0.18em] text-primary-100 backdrop-blur">SPORTBOOKING / ĐẶT SÂN DỄ HƠN</p>
              <h1 className="max-w-xl text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">Tìm sân tốt.<br /><span className="text-emerald-300">Chơi trận hay.</span></h1>
              <p className="mt-6 max-w-lg text-base leading-7 text-slate-200 sm:text-lg">Khám phá sân cầu lông chất lượng, xem lịch trống theo thời gian thực và đặt lịch trong vài phút.</p>
              <form onSubmit={handleSearch} className="mt-8 grid gap-2 rounded-2xl border border-white/20 bg-white p-2 shadow-2xl sm:grid-cols-[minmax(0,1fr)_180px_auto]">
                <label className="flex min-h-12 items-center rounded-xl bg-slate-50 px-4 text-slate-900 focus-within:ring-2 focus-within:ring-primary-400"><span className="sr-only">Tên sân hoặc khu vực</span><input value={keyword} onChange={(event) => setKeyword(event.target.value)} className="w-full bg-transparent text-sm font-semibold outline-none placeholder:text-slate-400" placeholder="Bạn muốn chơi ở đâu?" /></label>
                <label className="flex min-h-12 items-center rounded-xl bg-slate-50 px-3 text-slate-900 focus-within:ring-2 focus-within:ring-primary-400"><span className="sr-only">Môn thể thao</span><select value={selectedSport} onChange={(event) => setSelectedSport(event.target.value)} className="w-full bg-transparent text-sm font-semibold outline-none"><option value="all">Tất cả môn</option>{sports.map((sport) => <option key={sport.id} value={sport.id}>{sport.name}</option>)}</select></label>
                <Button type="submit" className="min-h-12 px-6">Tìm sân</Button>
              </form>
              <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-200"><span><strong className="mr-1 text-xl text-white">100+</strong> sân đối tác</span><span><strong className="mr-1 text-xl text-white">24/7</strong> đặt lịch</span><span><strong className="mr-1 text-xl text-white">4.8/5</strong> đánh giá</span></div>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6"><div className="flex items-center justify-between gap-3"><h2 className="text-sm font-extrabold text-slate-900 sm:text-base">Chọn môn bạn yêu thích</h2><Link to="/search" className="text-xs font-bold text-primary-700 hover:text-primary-800">Xem tất cả</Link></div><div className="mt-4 flex gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">{sports.map((sport) => <Link key={sport.id} to={`/search?sport=${sport.id}`} className="flex min-w-28 shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm font-bold text-slate-700 transition hover:border-primary-300 hover:bg-primary-50"><span aria-hidden="true" className="text-xl">{sport.icon}</span>{sport.name}</Link>)}</div></div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="mb-7 flex items-end justify-between gap-4"><div><p className="text-xs font-extrabold uppercase tracking-[0.18em] text-primary-700">Gần bạn hôm nay</p><h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">Sân nổi bật để bắt đầu</h2><p className="mt-2 text-sm text-slate-500">Lựa chọn được cộng đồng người chơi yêu thích.</p></div><Link to="/search" className="hidden text-sm font-bold text-primary-700 hover:text-primary-800 sm:block">Xem tất cả sân →</Link></div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{venues.slice(0, 6).map((venue) => <VenueCard key={venue.id} venue={venue} />)}</div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 sm:pb-20"><div className="relative overflow-hidden rounded-3xl bg-primary-800 px-6 py-10 text-white sm:px-10 sm:py-14"><ImageWithFallback src="https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=1200" fallbackSrc="/images/sports-court.svg" alt="Sân cầu lông trong nhà" className="absolute inset-0 h-full w-full object-cover opacity-25" /><div className="relative max-w-xl"><p className="text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-200">Dành cho chủ sân</p><h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">Đưa sân của bạn đến gần hơn với người chơi.</h2><p className="mt-3 text-sm leading-6 text-primary-100">Quản lý lịch, nhận đặt sân và phát triển cộng đồng thể thao của bạn trên một nền tảng.</p><Link to="/register" className="mt-6 inline-flex min-h-11 items-center rounded-control bg-white px-5 text-sm font-bold text-primary-800 hover:bg-primary-50">Trở thành đối tác</Link></div></div></section>
      </main>
      <Footer />
    </div>
  )
}
