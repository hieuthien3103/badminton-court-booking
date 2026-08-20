import { Link } from 'react-router-dom'
import { OwnerLayout } from './OwnerLayout'

const stats = [
	{ label: 'Doanh thu tháng này', value: '24.680.000đ', change: '+12,8%', tone: 'text-primary-700' },
	{ label: 'Lượt đặt sân', value: '186', change: '+8,4%', tone: 'text-blue-700' },
	{ label: 'Tỷ lệ lấp đầy', value: '78%', change: '+5,2%', tone: 'text-amber-700' },
	{ label: 'Đánh giá trung bình', value: '4.8/5', change: '124 đánh giá', tone: 'text-violet-700' },
]

const bookings = [
	{ customer: 'Nguyễn Minh Anh', court: 'Sân 01 · 18:00 - 19:00', status: 'Đã xác nhận', statusClass: 'bg-primary-50 text-primary-700' },
	{ customer: 'Trần Quốc Bảo', court: 'Sân 03 · 19:00 - 20:00', status: 'Chờ check-in', statusClass: 'bg-amber-50 text-amber-700' },
	{ customer: 'Lê Hoàng Nam', court: 'Sân 02 · 20:00 - 21:00', status: 'Đã thanh toán', statusClass: 'bg-blue-50 text-blue-700' },
]

export function Dashboard() {
	return (
		<OwnerLayout>
			<div className="mb-7 flex flex-wrap items-end justify-between gap-4">
				<div><p className="text-sm font-bold uppercase tracking-wide text-primary-700">Thứ tư, 20/08/2026</p><h1 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900">Tổng quan hoạt động</h1><p className="mt-2 text-slate-500">Theo dõi tình hình kinh doanh và lịch đặt sân của bạn.</p></div>
				<Link to="/owner/posts" className="rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-primary-700">+ Đăng bài mới</Link>
			</div>

			<section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
				{stats.map((stat) => <div key={stat.label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-soft"><p className="text-sm text-slate-500">{stat.label}</p><p className={`mt-3 text-2xl font-extrabold ${stat.tone}`}>{stat.value}</p><p className="mt-2 text-xs font-semibold text-primary-700">{stat.change}</p></div>)}
			</section>

			<div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
				<section className="rounded-xl border border-slate-200 bg-white shadow-soft">
					<div className="flex items-center justify-between border-b border-slate-100 p-5"><div><h2 className="font-extrabold text-slate-900">Lịch đặt sân hôm nay</h2><p className="mt-1 text-sm text-slate-500">Các lượt đặt cần xử lý trong ngày</p></div><Link to="/owner/bookings" className="text-sm font-bold text-primary-700">Xem tất cả</Link></div>
					<div className="divide-y divide-slate-100">{bookings.map((booking) => <div key={booking.customer} className="flex flex-wrap items-center justify-between gap-3 p-5"><div><p className="font-bold text-slate-800">{booking.customer}</p><p className="mt-1 text-sm text-slate-500">{booking.court}</p></div><span className={`rounded-full px-3 py-1 text-xs font-bold ${booking.statusClass}`}>{booking.status}</span></div>)}</div>
				</section>
				<section className="rounded-xl border border-slate-200 bg-white p-5 shadow-soft"><h2 className="font-extrabold text-slate-900">Thao tác nhanh</h2><div className="mt-4 grid gap-3"><Link to="/owner/venues" className="rounded-lg border border-slate-200 p-4 hover:border-primary-300 hover:bg-primary-50"><p className="font-bold text-slate-800">+ Thêm sân mới</p><p className="mt-1 text-sm text-slate-500">Cập nhật danh sách sân đang kinh doanh</p></Link><Link to="/owner/check-in" className="rounded-lg border border-slate-200 p-4 hover:border-primary-300 hover:bg-primary-50"><p className="font-bold text-slate-800">✓ Check-in khách</p><p className="mt-1 text-sm text-slate-500">Xác nhận khách đã đến sân</p></Link><Link to="/owner/posts" className="rounded-lg border border-slate-200 p-4 hover:border-primary-300 hover:bg-primary-50"><p className="font-bold text-slate-800">✎ Tạo bài viết</p><p className="mt-1 text-sm text-slate-500">Chia sẻ ưu đãi và thông tin sân</p></Link></div></section>
			</div>
		</OwnerLayout>
	)
}
