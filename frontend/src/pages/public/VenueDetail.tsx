import { useParams } from 'react-router-dom'
import { Navbar } from '../../components/layout/Navbar'
import { Footer } from '../../components/layout/Footer'
import { Button } from '../../components/ui/Button'
import { getVenueById } from '../../mocks/venues'
import { CourtTimeGrid } from '../../features/booking/CourtTimeGrid'
import { timeSlots, timeSlotHours, timeSlotCourts } from '../../mocks/timeSlots'
import { getSportById } from '../../config/sports'

export function VenueDetail() {
  const { id } = useParams()
  const venue = getVenueById(id ?? '')
  const sport = venue ? getSportById(venue.sportIds[0]) : undefined

  if (!venue) {
    return (
      <div>
        <Navbar />
        <main className="max-w-3xl mx-auto px-4 py-16 text-center text-slate-500">
          Không tìm thấy sân.
        </main>
        <Footer />
      </div>
    )
  }


  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 py-10 w-full">
        <p className="mb-4 text-xs font-semibold text-slate-500">TRANG CHỦ <span className="mx-1.5 text-slate-300">/</span> TÌM SÂN <span className="mx-1.5 text-slate-300">/</span> <span className="text-primary-700">{venue.name}</span></p>
        <div className="grid h-72 gap-2 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 md:grid-cols-2">
          <img src={venue.images[0]} alt={venue.name} className="h-full w-full object-cover md:row-span-2" />
          <img src={venue.images[1] ?? venue.images[0]} alt="Không gian sân" className="hidden h-full w-full object-cover md:block" />
          <div className="hidden bg-primary-900 p-6 text-white md:flex md:flex-col md:justify-end">
            <span className="mb-2 text-2xl text-amber-300">★ {venue.rating}</span>
            <p className="text-sm text-primary-100">Dựa trên {venue.reviewCount} đánh giá từ người chơi</p>
          </div>
        </div>
        <div className="mt-7 flex flex-col gap-5 border-b border-slate-200 pb-7 md:flex-row md:items-start md:justify-between">
          <div className="min-w-0">
            <div className="mb-2 flex flex-wrap items-center gap-2"><span className="rounded-md bg-primary-50 px-2.5 py-1 text-xs font-bold text-primary-700">{sport?.icon} {sport?.name ?? 'Thể thao'}</span><span className="text-sm font-semibold text-amber-600">★ {venue.rating} <span className="font-normal text-slate-500">({venue.reviewCount} đánh giá)</span></span></div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">{venue.name}</h1>
            <p className="text-slate-500 mt-2">⌖ {venue.address}, {venue.city}</p>
          </div>
          <Button size="lg">Đặt sân ngay →</Button>
        </div>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">Đặt lịch theo sân</h2>
            <p className="mt-1 text-sm text-slate-500">Chọn khung giờ phù hợp để tiếp tục thanh toán.</p>
            <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4 shadow-soft">
              <CourtTimeGrid
                slots={timeSlots}
                courts={timeSlotCourts}
                hours={timeSlotHours}
                pricePerHour={venue.priceFrom}
                onConfirm={(selected) => {
                  console.log('Slots đã chọn:', selected)
                }}
              />
            </div>
          </div>
          <aside className="h-fit rounded-xl border border-slate-200 bg-white p-5 shadow-soft">
            <h2 className="font-extrabold text-slate-900">Về sân bóng này</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">{venue.description}</p>
            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5 text-sm text-slate-600">
              <span>▣ Bãi đỗ xe</span><span>⌁ Wi-Fi miễn phí</span><span>◷ Mở cả ngày</span><span>☕ Căng tin</span>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  )
}
