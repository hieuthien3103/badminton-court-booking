import { useEffect, useState } from 'react'
import { AdminLayout } from './AdminLayout'
import { getMockData, subscribeToMockData } from '../../mocks/mockStore'

type RoleFilter = 'ALL' | 'CUSTOMER' | 'OWNER' | 'ADMIN'
type StatusFilter = 'ALL' | 'ACTIVE' | 'PENDING'

export function UserManagement() {
  const [query, setQuery] = useState('')
  const [role, setRole] = useState<RoleFilter>('ALL')
  const [status, setStatus] = useState<StatusFilter>('ALL')
  const [fromDate, setFromDate] = useState('')
  const [toDate, setToDate] = useState('')
  const [bookingFrom, setBookingFrom] = useState('')
  const [bookingTo, setBookingTo] = useState('')
  const [data, setData] = useState(getMockData)

  useEffect(() => subscribeToMockData(() => setData(getMockData())), [])

  const visibleUsers = data.users.filter((user) => {
    const text = `${user.fullName} ${user.email} ${user.phone ?? ''}`.toLocaleLowerCase('vi-VN')
    const isPending = user.role === 'OWNER' && data.ownerApplications.some((application) => application.name === user.fullName && application.status === 'PENDING')
    const joinedDate = user.joinedAt ?? ''
    return text.includes(query.trim().toLocaleLowerCase('vi-VN'))
      && (role === 'ALL' || user.role === role)
      && (status === 'ALL' || (status === 'PENDING' ? isPending : !isPending))
      && (!fromDate || joinedDate >= fromDate)
      && (!toDate || joinedDate <= toDate)
  })

  const topCustomers = data.users.filter((user) => user.role === 'CUSTOMER').map((user) => {
    const customerBookings = data.bookings.filter((booking) => {
      const bookingDate = booking.startTime.slice(0, 10)
      return booking.customerId === user.id && (!bookingFrom || bookingDate >= bookingFrom) && (!bookingTo || bookingDate <= bookingTo)
    })
    return { ...user, revenue: customerBookings.reduce((total, booking) => total + booking.totalPrice, 0), bookingCount: customerBookings.length }
  }).sort((first, second) => second.revenue - first.revenue).slice(0, 10)

  function clearFilters() {
    setQuery(''); setRole('ALL'); setStatus('ALL'); setFromDate(''); setToDate(''); setBookingFrom(''); setBookingTo('')
  }

  return <AdminLayout>
    <div className="mb-7"><p className="text-sm font-bold uppercase tracking-wide text-primary-700">Quản trị tài khoản</p><h1 className="mt-1 text-3xl font-extrabold tracking-tight">Người dùng</h1><p className="mt-2 text-slate-500">Lọc hồ sơ và theo dõi nhóm khách hàng có doanh số cao nhất.</p></div>
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-soft">
      <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="font-extrabold">Bộ lọc nâng cao</h2><p className="mt-1 text-sm text-slate-500">Kết quả: {visibleUsers.length}/{data.users.length} tài khoản</p></div><button type="button" onClick={clearFilters} className="text-sm font-bold text-primary-700">Đặt lại bộ lọc</button></div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <label className="text-xs font-bold text-slate-500 lg:col-span-2">Từ khóa<input value={query} onChange={(event) => setQuery(event.target.value)} className="mt-1 h-11 w-full rounded-lg border border-slate-200 px-3 text-sm font-normal text-slate-700 outline-none focus:border-primary-500" placeholder="Tên, email hoặc số điện thoại" /></label>
        <label className="text-xs font-bold text-slate-500">Vai trò<select value={role} onChange={(event) => setRole(event.target.value as RoleFilter)} className="mt-1 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm font-normal text-slate-700 outline-none focus:border-primary-500"><option value="ALL">Tất cả vai trò</option><option value="CUSTOMER">Khách hàng</option><option value="OWNER">Chủ sân</option><option value="ADMIN">Admin</option></select></label>
        <label className="text-xs font-bold text-slate-500">Trạng thái<select value={status} onChange={(event) => setStatus(event.target.value as StatusFilter)} className="mt-1 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm font-normal text-slate-700 outline-none focus:border-primary-500"><option value="ALL">Tất cả trạng thái</option><option value="ACTIVE">Đang hoạt động</option><option value="PENDING">Chờ duyệt</option></select></label>
        <label className="text-xs font-bold text-slate-500">Tham gia từ<input type="date" value={fromDate} onChange={(event) => setFromDate(event.target.value)} className="mt-1 h-11 w-full rounded-lg border border-slate-200 px-3 text-sm font-normal text-slate-700 outline-none focus:border-primary-500" /></label>
        <label className="text-xs font-bold text-slate-500">Tham gia đến<input type="date" value={toDate} onChange={(event) => setToDate(event.target.value)} className="mt-1 h-11 w-full rounded-lg border border-slate-200 px-3 text-sm font-normal text-slate-700 outline-none focus:border-primary-500" /></label>
      </div>
      <div className="mt-5 border-t border-slate-100 pt-4"><p className="text-sm font-extrabold text-slate-800">Khoảng ngày tính doanh số Top 10</p><p className="mt-1 text-xs text-slate-500">Để trống để tính toàn bộ lịch đặt sân.</p><div className="mt-3 grid gap-4 sm:grid-cols-2"><label className="text-xs font-bold text-slate-500">Đặt sân từ<input type="date" value={bookingFrom} onChange={(event) => setBookingFrom(event.target.value)} className="mt-1 h-11 w-full rounded-lg border border-slate-200 px-3 text-sm font-normal text-slate-700 outline-none focus:border-primary-500" /></label><label className="text-xs font-bold text-slate-500">Đặt sân đến<input type="date" value={bookingTo} onChange={(event) => setBookingTo(event.target.value)} className="mt-1 h-11 w-full rounded-lg border border-slate-200 px-3 text-sm font-normal text-slate-700 outline-none focus:border-primary-500" /></label></div></div>
    </section>
    <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-soft"><div className="border-b border-slate-100 p-5"><h2 className="font-extrabold">Danh sách người dùng</h2></div><div className="overflow-x-auto"><table className="w-full min-w-[680px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500"><tr><th className="px-5 py-3">Người dùng</th><th className="px-5 py-3">Vai trò</th><th className="px-5 py-3">Trạng thái</th><th className="px-5 py-3">Ngày tham gia</th></tr></thead><tbody className="divide-y divide-slate-100">{visibleUsers.map((user) => { const pending = user.role === 'OWNER' && data.ownerApplications.some((application) => application.name === user.fullName && application.status === 'PENDING'); return <tr key={user.email} className="hover:bg-slate-50"><td className="px-5 py-4"><p className="font-bold text-slate-800">{user.fullName}</p><p className="mt-1 text-xs text-slate-500">{user.email}{user.phone && ` · ${user.phone}`}</p></td><td className="px-5 py-4 text-slate-600">{user.role === 'CUSTOMER' ? 'Khách hàng' : user.role === 'OWNER' ? 'Chủ sân' : 'Admin'}</td><td className="px-5 py-4"><span className={`rounded-full px-2.5 py-1 text-xs font-bold ${pending ? 'bg-amber-50 text-amber-700' : 'bg-primary-50 text-primary-700'}`}>{pending ? 'Chờ duyệt' : 'Đang hoạt động'}</span></td><td className="px-5 py-4 text-slate-500">{user.joinedAt ?? '20/08/2026'}</td></tr> })}</tbody></table></div>{visibleUsers.length === 0 && <p className="p-8 text-center text-sm text-slate-500">Không có tài khoản phù hợp bộ lọc.</p>}</section>
      <section className="rounded-xl border border-slate-200 bg-white shadow-soft"><div className="border-b border-slate-100 p-5"><h2 className="font-extrabold">Top 10 khách hàng</h2><p className="mt-1 text-sm text-slate-500">Xếp theo tổng tiền đặt sân trong khoảng đã chọn.</p></div><div className="divide-y divide-slate-100">{topCustomers.map((customer, index) => <div key={customer.id} className="flex items-center gap-3 p-4"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary-50 text-sm font-extrabold text-primary-700">{index + 1}</span><div className="min-w-0 flex-1"><p className="truncate font-bold text-slate-800">{customer.fullName}</p><p className="text-xs text-slate-500">{customer.bookingCount} lượt đặt</p></div><strong className="text-sm text-primary-700">{customer.revenue.toLocaleString('vi-VN')}đ</strong></div>)}{topCustomers.length === 0 && <p className="p-6 text-center text-sm text-slate-500">Chưa có dữ liệu doanh số.</p>}</div></section>
    </div>
  </AdminLayout>
}
