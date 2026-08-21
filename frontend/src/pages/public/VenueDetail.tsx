import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Navbar } from '../../components/layout/Navbar'
import { Footer } from '../../components/layout/Footer'
import { getVenueById } from '../../mocks/venues'
import { CourtTimeGrid } from '../../features/booking/CourtTimeGrid'
import { timeSlots, timeSlotHours, timeSlotCourts } from '../../mocks/timeSlots'
import { ImageWithFallback } from '../../components/ui/ImageWithFallback'

export function VenueDetail() {
  const { id } = useParams()
  const venue = getVenueById(id ?? '')
  const [selectedDate, setSelectedDate] = useState(() => new Date().toISOString().slice(0, 10))
  const [bookingMessage, setBookingMessage] = useState('')

  const dateOptions = useMemo(() => Array.from({ length: 5 }, (_, index) => {
    const date = new Date()
    date.setDate(date.getDate() + index)
    return {
      value: date.toISOString().slice(0, 10),
      day: index === 0 ? 'Hôm nay' : date.toLocaleDateString('vi-VN', { weekday: 'short' }),
      label: date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' }),
    }
  }), [])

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
    <div>
      <Navbar />
      <main className="min-h-screen bg-slate-50">
        <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:py-10">
          <div className="mb-6 flex items-center gap-2 text-sm text-slate-500">
            <span>Tìm sân</span><span aria-hidden="true">/</span><span className="font-semibold text-slate-900">{venue.name}</span>
          </div>

          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft-md">
            <div className="grid lg:grid-cols-[1.05fr_.95fr]">
              <ImageWithFallback src={venue.images[0]} fallbackSrc={venue.images[1]} alt={venue.name} className="h-64 w-full object-cover sm:h-80 lg:h-full lg:min-h-[350px]" />
              <div className="flex flex-col justify-between p-5 sm:p-8">
                <div>
                  <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-bold">
                    <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-emerald-700">Đang nhận đặt sân</span>
                    <span className="text-amber-600">{venue.rating.toFixed(1)} / 5</span>
                    <span className="font-medium text-slate-400">({venue.reviewCount} đánh giá)</span>
                  </div>
                  <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">{venue.name}</h1>
                  <p className="mt-3 text-sm leading-6 text-slate-500">{venue.address}, {venue.city}</p>
                  <p className="mt-5 max-w-xl text-sm leading-6 text-slate-600">{venue.description}</p>
                </div>
                <div className="mt-7 flex flex-wrap items-end justify-between gap-4 border-t border-slate-100 pt-5">
                  <div><p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Giá từ</p><p className="mt-1 text-2xl font-extrabold text-primary-700">{venue.priceFrom.toLocaleString('vi-VN')}đ <span className="text-sm font-medium text-slate-400">/ giờ</span></p></div>
                  <a href="#choose-time" className="inline-flex h-11 items-center rounded-control bg-primary-600 px-5 text-sm font-bold text-white shadow-sm transition hover:bg-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 focus-visible:ring-offset-2">Chọn giờ trống</a>
                </div>
              </div>
            </div>
          </section>

          <div id="choose-time" className="mt-8 grid min-w-0 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
            <section className="min-w-0">
              <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                <div><p className="text-xs font-extrabold uppercase tracking-[0.18em] text-primary-700">Bước 1 / 2</p><h2 className="mt-2 text-2xl font-extrabold text-slate-950">Chọn ngày và khung giờ</h2><p className="mt-1 text-sm text-slate-500">Mỗi ô tương ứng 30 phút. Chọn ít nhất 1 giờ liên tiếp.</p></div>
                <div className="rounded-lg bg-primary-50 px-3 py-2 text-xs font-bold text-primary-700">Giá cập nhật theo sân</div>
              </div>
              <div className="mb-5 grid grid-cols-5 gap-2" aria-label="Chọn ngày đặt sân">
                {dateOptions.map((date) => (
                  <button key={date.value} type="button" onClick={() => { setSelectedDate(date.value); setBookingMessage('') }} className={`rounded-xl border px-2 py-3 text-center transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 ${selectedDate === date.value ? 'border-primary-600 bg-primary-600 text-white shadow-sm' : 'border-slate-200 bg-white text-slate-600 hover:border-primary-300'}`}>
                    <span className="block text-[11px] font-bold uppercase">{date.day}</span><span className="mt-1 block text-sm font-extrabold">{date.label}</span>
                  </button>
                ))}
              </div>
              <CourtTimeGrid slots={timeSlots} courts={timeSlotCourts} hours={timeSlotHours} pricePerHour={venue.priceFrom} onConfirm={(selected) => setBookingMessage(`Đã chọn ${selected.length} khung giờ cho ngày ${new Date(selectedDate).toLocaleDateString('vi-VN')}.`)} />
              {bookingMessage && <div role="status" className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-800">{bookingMessage} Bước tiếp theo là xác nhận thông tin và thanh toán.</div>}
            </section>
            <aside className="hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-soft lg:sticky lg:top-24 lg:block">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-primary-700">Đặt sân nhanh</p><h2 className="mt-2 text-lg font-extrabold text-slate-950">Chọn giờ phù hợp</h2>
              <div className="mt-5 space-y-3 text-sm text-slate-600"><p className="flex justify-between gap-3"><span>Ngày</span><strong className="text-slate-900">{new Date(selectedDate).toLocaleDateString('vi-VN')}</strong></p><p className="flex justify-between gap-3"><span>Thời lượng tối thiểu</span><strong className="text-slate-900">1 giờ</strong></p><p className="flex justify-between gap-3"><span>Giá tham khảo</span><strong className="text-primary-700">{venue.priceFrom.toLocaleString('vi-VN')}đ/giờ</strong></p></div>
              <p className="mt-6 border-t border-slate-100 pt-5 text-xs leading-5 text-slate-500">Bạn chỉ thanh toán sau khi kiểm tra lại sân, ngày và thời gian đã chọn.</p>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}