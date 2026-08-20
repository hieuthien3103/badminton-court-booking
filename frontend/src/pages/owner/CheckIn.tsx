import { useEffect, useState } from 'react'
import { OwnerLayout } from './OwnerLayout'
import { getMockData, subscribeToMockData, updateMockData } from '../../mocks/mockStore'

export function CheckIn() {
  const [query, setQuery] = useState('')
  const [data, setData] = useState(getMockData)
  const bookings = data.checkIns
  const checkedIn = bookings.filter((booking) => booking.checkedIn).map((booking) => booking.code)
  const normalizedQuery = query.trim().toLocaleLowerCase('vi-VN')
  const visibleBookings = bookings.filter((booking) => `${booking.customer} ${booking.phone}`.toLocaleLowerCase('vi-VN').includes(normalizedQuery))

  useEffect(() => subscribeToMockData(() => setData(getMockData())), [])

  function confirmCheckIn(code: string) {
    updateMockData((current) => ({ ...current, checkIns: current.checkIns.map((booking) => booking.code === code ? { ...booking, checkedIn: true } : booking) }))
    setData(getMockData())
  }

  return (
    <OwnerLayout>
      <div className="mb-7">
        <p className="text-sm font-bold uppercase tracking-wide text-primary-700">Đón khách tại sân</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight">Check-in hôm nay</h1>
        <p className="mt-2 text-slate-500">Tìm theo tên khách hoặc số điện thoại để xác nhận khách đã đến.</p>
      </div>
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-soft"><p className="text-sm text-slate-500">Tổng lượt đặt</p><p className="mt-2 text-2xl font-extrabold">{bookings.length}</p></div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-soft"><p className="text-sm text-slate-500">Đã check-in</p><p className="mt-2 text-2xl font-extrabold text-primary-700">{checkedIn.length}</p></div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-soft"><p className="text-sm text-slate-500">Đang chờ</p><p className="mt-2 text-2xl font-extrabold text-amber-600">{bookings.length - checkedIn.length}</p></div>
      </div>
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-soft">
        <div className="border-b border-slate-100 p-5">
          <label className="block text-sm font-semibold text-slate-700">Tìm khách hàng
            <input value={query} onChange={(event) => setQuery(event.target.value)} className="mt-2 h-12 w-full rounded-lg border border-slate-200 px-4 outline-none focus:border-primary-500" placeholder="Nhập tên khách hoặc số điện thoại" />
          </label>
          <p className="mt-2 text-xs text-slate-500">Ví dụ: Nguyễn Minh Anh hoặc 090 123 4567</p>
        </div>
        <div className="divide-y divide-slate-100">
          {visibleBookings.map((booking) => {
            const isCheckedIn = checkedIn.includes(booking.code)
            return <div key={booking.code} className="flex flex-wrap items-center justify-between gap-4 p-5"><div><p className="font-bold text-slate-900">{booking.customer}</p><p className="mt-1 text-sm text-slate-500">{booking.phone} · {booking.code}</p><p className="mt-1 text-sm font-semibold text-slate-700">{booking.court} · {booking.time}</p></div>{isCheckedIn ? <span className="rounded-lg bg-primary-50 px-4 py-2.5 text-sm font-bold text-primary-700">✓ Đã check-in</span> : <button type="button" onClick={() => confirmCheckIn(booking.code)} className="rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-primary-700">Xác nhận check-in</button>}</div>
          })}
          {visibleBookings.length === 0 && <p className="p-8 text-center text-sm text-slate-500">Không tìm thấy khách theo tên hoặc số điện thoại này.</p>}
        </div>
      </section>
    </OwnerLayout>
  )
}
