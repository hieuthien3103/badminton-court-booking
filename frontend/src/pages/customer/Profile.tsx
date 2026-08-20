import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Footer } from '../../components/layout/Footer'
import { Navbar } from '../../components/layout/Navbar'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { updateMockData } from '../../mocks/mockStore'

type CustomerProfile = { fullName: string; email: string; phone: string; birthday: string; avatarName: string }

const defaultProfile: CustomerProfile = {
  fullName: 'Nguyễn Văn A',
  email: 'customer@example.com',
  phone: '090 123 4567',
  birthday: '',
  avatarName: '',
}

function getStoredProfile() {
  const storedUser = localStorage.getItem('provenue_user')
  if (!storedUser) return defaultProfile
  try {
    return { ...defaultProfile, ...JSON.parse(storedUser) }
  } catch {
    return defaultProfile
  }
}

export function Profile() {
  const [profile, setProfile] = useState<CustomerProfile>(getStoredProfile)
  const [saved, setSaved] = useState(false)

  function updateProfile(field: keyof CustomerProfile, value: string) {
    setProfile((current) => ({ ...current, [field]: value }))
    setSaved(false)
  }

  function saveProfile(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const storedUser = localStorage.getItem('provenue_user')
    const user = storedUser ? JSON.parse(storedUser) : { id: 'u1', role: 'CUSTOMER' }
    localStorage.setItem('provenue_user', JSON.stringify({ ...user, ...profile }))
    updateMockData((data) => ({ ...data, users: data.users.map((item) => item.id === user.id ? { ...item, ...profile } : item) }))
    setSaved(true)
  }

  return <div className="min-h-screen bg-slate-50"><Navbar /><main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 md:py-12"><div className="mb-7"><p className="text-sm font-bold uppercase tracking-wide text-primary-700">Tài khoản của tôi</p><h1 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900">Thông tin cá nhân</h1><p className="mt-2 text-slate-500">Cập nhật thông tin để việc đặt sân thuận tiện hơn.</p></div><div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]"><aside className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft"><div className="mx-auto grid size-24 place-items-center rounded-full bg-primary-100 text-4xl text-primary-700">{profile.avatarName ? '🖼️' : profile.fullName.charAt(0).toUpperCase()}</div><h2 className="mt-4 text-center font-extrabold text-slate-900">{profile.fullName}</h2><p className="mt-1 text-center text-sm text-slate-500">Khách hàng</p><label className="mt-5 block cursor-pointer rounded-lg border border-slate-200 px-3 py-2.5 text-center text-sm font-bold text-slate-600 hover:border-primary-300 hover:bg-primary-50">Đổi ảnh đại diện<input type="file" accept="image/*" className="sr-only" onChange={(event) => updateProfile('avatarName', event.target.files?.[0]?.name ?? '')} /></label><nav className="mt-6 border-t border-slate-100 pt-4"><Link to="/customer/bookings" className="block rounded-lg bg-primary-50 px-3 py-2.5 text-sm font-bold text-primary-700">Lịch sử đặt sân</Link><Link to="/customer/settings" className="mt-1 block rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50">Cài đặt tài khoản</Link></nav></aside><form onSubmit={saveProfile} className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft"><div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-5"><div><h2 className="font-extrabold text-slate-900">Chỉnh sửa hồ sơ</h2><p className="mt-1 text-sm text-slate-500">Thông tin này chỉ dùng cho tài khoản của bạn.</p></div><span className="rounded-full bg-primary-50 px-3 py-1 text-xs font-bold text-primary-700">Đã xác thực</span></div><div className="mt-6 grid gap-5 sm:grid-cols-2"><Input label="Họ và tên" required value={profile.fullName} onChange={(event) => updateProfile('fullName', event.target.value)} placeholder="Nguyễn Văn A" /><Input label="Email" required type="email" value={profile.email} onChange={(event) => updateProfile('email', event.target.value)} placeholder="you@example.com" /><Input label="Số điện thoại" required type="tel" value={profile.phone} onChange={(event) => updateProfile('phone', event.target.value)} placeholder="090 123 4567" /><Input label="Ngày sinh" type="date" value={profile.birthday} onChange={(event) => updateProfile('birthday', event.target.value)} /></div>{saved && <p className="mt-5 rounded-lg bg-primary-50 px-4 py-3 text-sm font-semibold text-primary-700">Thông tin cá nhân đã được cập nhật.</p>}<div className="mt-7 flex flex-wrap justify-end gap-3"><Link to="/"><Button type="button" variant="outline">Hủy</Button></Link><Button type="submit">Lưu thay đổi</Button></div></form></div></main><Footer /></div>
}
