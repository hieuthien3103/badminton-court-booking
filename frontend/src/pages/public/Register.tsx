import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'

export function Register() {
  const navigate = useNavigate()
  const [role, setRole] = useState<'CUSTOMER' | 'OWNER'>('CUSTOMER')
  const [submitted, setSubmitted] = useState(false)
  const [idFront, setIdFront] = useState('')
  const [idBack, setIdBack] = useState('')
  const [acceptLegal, setAcceptLegal] = useState(false)
  const [error, setError] = useState('')

  function submitRegister(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (role === 'OWNER' && (!idFront || !idBack || !acceptLegal)) {
      setError('Chủ sân cần tải đủ hai mặt CCCD và xác nhận trách nhiệm pháp lý.')
      return
    }
    setError('')
    setSubmitted(true)
    localStorage.setItem('provenue_user', JSON.stringify({ fullName: 'Tài khoản mới', role }))
    window.setTimeout(() => navigate(role === 'OWNER' ? '/owner' : '/'), 700)
  }

  return (
    <div className="grid min-h-screen bg-slate-50 lg:grid-cols-[minmax(0,1fr)_460px]">
      <div className="hidden bg-primary-900 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <Link to="/" className="text-xl font-extrabold">🏸 Pro<span className="text-primary-300">Venue</span></Link>
        <div><p className="text-sm font-bold uppercase tracking-[0.2em] text-primary-300">Tham gia cộng đồng</p><h2 className="mt-4 max-w-lg text-5xl font-extrabold leading-tight">Tìm sân, đặt lịch, chơi hết mình.</h2><p className="mt-5 max-w-md leading-7 text-primary-100">Tạo tài khoản miễn phí để lưu sân yêu thích và nhận ưu đãi phù hợp.</p></div>
        <p className="text-sm text-primary-200">Nhanh chóng · Minh bạch · Tiện lợi</p>
      </div>
      <div className="flex items-center justify-center px-4 py-10 sm:px-8">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-soft-md sm:p-8">
        <Link to="/" className="mb-8 flex items-center justify-center gap-2 text-lg font-extrabold text-slate-900">🏸 Pro<span className="text-primary-600">Venue</span></Link>
        <h1 className="text-2xl font-extrabold text-slate-900">Tạo tài khoản</h1>
        <p className="mt-2 mb-7 text-sm text-slate-500">Bắt đầu tìm sân, đặt lịch hoặc đăng ký trở thành chủ sân.</p>
        <form onSubmit={submitRegister} className="space-y-4">
          <Input label="Họ và tên" id="fullName" placeholder="Nguyễn Văn A" />
          <Input label="Email" type="email" id="email" placeholder="you@example.com" />
          <Input label="Mật khẩu" type="password" id="password" placeholder="••••••••" />
          <fieldset><legend className="mb-2 block text-sm font-medium text-slate-700">Bạn tham gia với vai trò</legend><div className="grid grid-cols-2 gap-2"><label className={`cursor-pointer rounded-lg border p-3 text-sm ${role === 'CUSTOMER' ? 'border-primary-500 bg-primary-50 text-primary-700' : 'border-slate-200 text-slate-600'}`}><input className="sr-only" type="radio" checked={role === 'CUSTOMER'} onChange={() => setRole('CUSTOMER')} />Khách hàng<span className="mt-1 block text-xs opacity-70">Tìm và đặt sân</span></label><label className={`cursor-pointer rounded-lg border p-3 text-sm ${role === 'OWNER' ? 'border-primary-500 bg-primary-50 text-primary-700' : 'border-slate-200 text-slate-600'}`}><input className="sr-only" type="radio" checked={role === 'OWNER'} onChange={() => setRole('OWNER')} />Chủ sân<span className="mt-1 block text-xs opacity-70">Quản lý sân</span></label></div></fieldset>
          {role === 'OWNER' && <div className="space-y-4 rounded-xl border border-amber-200 bg-amber-50 p-4"><div><p className="font-extrabold text-amber-900">Xác minh chủ sân</p><p className="mt-1 text-xs leading-5 text-amber-800">Thông tin này được dùng để xác minh danh tính và chịu trách nhiệm cho hoạt động đăng sân.</p></div><Input label="Số CCCD" id="identityNumber" inputMode="numeric" required placeholder="Nhập 12 chữ số trên CCCD" /><div className="grid gap-3 sm:grid-cols-2"><label className="block text-sm font-medium text-slate-700">CCCD mặt trước<input required type="file" accept="image/*" onChange={(event) => setIdFront(event.target.files?.[0]?.name ?? '')} className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white p-2 text-xs text-slate-600 file:mr-2 file:rounded file:border-0 file:bg-primary-50 file:px-2 file:py-1 file:font-bold file:text-primary-700" />{idFront && <span className="mt-1 block truncate text-xs text-primary-700">Đã chọn: {idFront}</span>}</label><label className="block text-sm font-medium text-slate-700">CCCD mặt sau<input required type="file" accept="image/*" onChange={(event) => setIdBack(event.target.files?.[0]?.name ?? '')} className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white p-2 text-xs text-slate-600 file:mr-2 file:rounded file:border-0 file:bg-primary-50 file:px-2 file:py-1 file:font-bold file:text-primary-700" />{idBack && <span className="mt-1 block truncate text-xs text-primary-700">Đã chọn: {idBack}</span>}</label></div><label className="flex items-start gap-2 text-xs leading-5 text-amber-900"><input type="checkbox" checked={acceptLegal} onChange={(event) => setAcceptLegal(event.target.checked)} className="mt-1 accent-primary-600" />Tôi cam kết thông tin cung cấp là chính xác, có quyền kinh doanh sân và chịu trách nhiệm dân sự, hành chính hoặc hình sự đối với nội dung, dịch vụ và giao dịch phát sinh trên nền tảng.</label></div>}
          {error && <p className="rounded-lg bg-red-50 px-3 py-2.5 text-sm text-red-700">{error}</p>}
          {submitted && <p className="rounded-lg bg-primary-50 px-3 py-2.5 text-sm text-primary-700">Tài khoản đã được tạo. Đang chuyển đến khu vực của bạn...</p>}
          <Button className="w-full" type="submit">Tạo tài khoản</Button>
        </form>
        <p className="text-sm text-slate-500 mt-4 text-center">
          Đã có tài khoản?{' '}
          <Link to="/login" className="text-primary-600 font-bold">Đăng nhập</Link>
        </p>
      </div>
      </div>
    </div>
  )
}
