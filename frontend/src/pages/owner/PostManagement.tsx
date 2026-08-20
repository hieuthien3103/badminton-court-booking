import { useState } from 'react'
import { GoogleLocationPicker } from '../../components/ui/GoogleLocationPicker'
import { OwnerLayout } from './OwnerLayout'
import { sports } from '../../config/sports'
import { updateMockData } from '../../mocks/mockStore'

export function PostManagement() {
  const [published, setPublished] = useState(false)
  const [imageNames, setImageNames] = useState<string[]>([])
  const [location, setLocation] = useState({ address: '', latitude: 10.7769, longitude: 106.7009 })

  function submitPost(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    updateMockData((data) => ({ ...data, posts: [{ id: `post-${Date.now()}`, title: String(formData.get('title') ?? 'Bài viết mới'), venue: String(formData.get('venue') ?? 'Sân của tôi'), status: 'DRAFT', createdAt: 'vừa xong' }, ...data.posts] }))
    setPublished(true)
  }

  return (
    <OwnerLayout>
      <div className="mb-7">
        <p className="text-sm font-bold uppercase tracking-wide text-primary-700">Kết nối khách hàng</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight">Đăng bài viết</h1>
        <p className="mt-2 text-slate-500">Chia sẻ ưu đãi, lịch hoạt động và tin tức mới nhất của sân.</p>
      </div>
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <form onSubmit={submitPost} className="rounded-xl border border-slate-200 bg-white p-5 shadow-soft sm:p-6">
          <h2 className="font-extrabold text-slate-900">Tạo bài viết mới</h2>
          {published && <p className="mt-4 rounded-lg bg-primary-50 px-4 py-3 text-sm font-semibold text-primary-700">Bài viết đã được lưu vào bản nháp.</p>}
          <label className="mt-5 block text-sm font-semibold text-slate-700">Tiêu đề<input name="title" required className="mt-2 h-11 w-full rounded-lg border border-slate-200 px-3 font-normal outline-none focus:border-primary-500" placeholder="Ví dụ: Ưu đãi đặt sân cuối tuần" /></label>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-semibold text-slate-700">Tên sân<input name="venue" required className="mt-2 h-11 w-full rounded-lg border border-slate-200 px-3 font-normal outline-none focus:border-primary-500" placeholder="Sân cầu lông Thành Công" /></label>
            <label className="text-sm font-semibold text-slate-700">Môn thể thao<select required defaultValue="" className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 font-normal outline-none focus:border-primary-500"><option value="" disabled>Chọn môn thể thao</option>{sports.map((sport) => <option key={sport.id} value={sport.id}>{sport.icon} {sport.name}</option>)}</select></label>
            <GoogleLocationPicker value={location} onChange={setLocation} />
            <label className="text-sm font-semibold text-slate-700">Giờ hoạt động<input required className="mt-2 h-11 w-full rounded-lg border border-slate-200 px-3 font-normal outline-none focus:border-primary-500" placeholder="06:00 - 23:00" /></label>
            <label className="text-sm font-semibold text-slate-700">Giá thuê từ (đ/giờ)<input required type="number" min="0" className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 font-normal outline-none focus:border-primary-500" placeholder="80000" /></label>
            <label className="text-sm font-semibold text-slate-700">Số điện thoại đặt sân<input required type="tel" className="mt-2 h-11 w-full rounded-lg border border-slate-200 px-3 font-normal outline-none focus:border-primary-500" placeholder="090 123 4567" /></label>
          </div>
          <label className="mt-4 block text-sm font-semibold text-slate-700">Ảnh sân <span className="font-normal text-slate-500">(tối thiểu 1 ảnh)</span><input required type="file" accept="image/*" multiple onChange={(event) => setImageNames(Array.from(event.target.files ?? []).map((file) => file.name))} className="mt-2 block w-full rounded-lg border border-slate-300 bg-white p-2 text-xs text-slate-600 file:mr-3 file:rounded file:border-0 file:bg-primary-50 file:px-3 file:py-1.5 file:font-bold file:text-primary-700" />{imageNames.length > 0 && <span className="mt-1 block text-xs text-primary-700">Đã chọn {imageNames.length} ảnh: {imageNames.join(', ')}</span>}</label>
          <label className="mt-4 block text-sm font-semibold text-slate-700">Nội dung<textarea required rows={8} className="mt-2 w-full resize-y rounded-lg border border-slate-200 p-3 font-normal outline-none focus:border-primary-500" placeholder="Viết nội dung bài đăng..." /></label>
          <div className="mt-4 grid gap-4 sm:grid-cols-2"><label className="text-sm font-semibold text-slate-700">Hiển thị trên sân<select className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 font-normal outline-none focus:border-primary-500"><option>Toàn bộ sân</option><option>Sân cầu lông Thành Công</option></select></label><label className="text-sm font-semibold text-slate-700">Trạng thái<select className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 font-normal outline-none focus:border-primary-500"><option>Lưu bản nháp</option><option>Đăng ngay</option></select></label></div>
          <button className="mt-6 rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-primary-700">Lưu bài viết</button>
        </form>
        <aside className="rounded-xl border border-slate-200 bg-white p-5 shadow-soft"><h2 className="font-extrabold text-slate-900">Bài viết gần đây</h2><div className="mt-4 divide-y divide-slate-100"><div className="py-4 first:pt-0"><p className="font-bold text-slate-800">Ưu đãi tháng 8 - giảm 20%</p><p className="mt-1 text-xs text-slate-500">Đã đăng · 2 ngày trước</p></div><div className="py-4"><p className="font-bold text-slate-800">Mở thêm sân mới tại Quận 1</p><p className="mt-1 text-xs text-slate-500">Bản nháp · 5 ngày trước</p></div></div></aside>
      </div>
    </OwnerLayout>
  )
}
