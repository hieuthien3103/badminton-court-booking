import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import { users } from '../../mocks/users'
import { updateMockData } from '../../mocks/mockStore'

export function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function submitLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const user = users.find((item) => item.email === email.trim())
    if (!user || password.length < 4) {
      setError('Email hoặc mật khẩu chưa đúng. Bạn có thể dùng tài khoản demo bên dưới.')
      return
    }
    localStorage.setItem('provenue_user', JSON.stringify(user))
    updateMockData((data) => data.users.some((item) => item.id === user.id) ? data : { ...data, users: [...data.users, user] })
    navigate(user.role === 'OWNER' ? '/owner' : user.role === 'ADMIN' ? '/admin' : '/')
  }

  function fillDemoAccount(accountEmail: string) {
    setEmail(accountEmail)
    setPassword('123456')
    setError('')
  }

  return (
    <div className="grid min-h-screen bg-slate-50 lg:grid-cols-[minmax(0,1fr)_460px]">
      <div className="hidden bg-primary-900 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <Link to="/" className="text-xl font-extrabold">🏸 Pro<span className="text-primary-300">Venue</span></Link>
        <div><p className="text-sm font-bold uppercase tracking-[0.2em] text-primary-300">Đặt sân đơn giản hơn</p><h2 className="mt-4 max-w-lg text-5xl font-extrabold leading-tight">Mỗi trận đấu hay bắt đầu từ một sân tốt.</h2><p className="mt-5 max-w-md leading-7 text-primary-100">Tìm sân phù hợp, xem lịch trống và quản lý mọi lượt đặt trong một nơi.</p></div>
        <p className="text-sm text-primary-200">ProVenue Marketplace · 2026</p>
      </div>
      <div className="flex items-center justify-center px-4 py-10 sm:px-8">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-soft-md sm:p-8">
        <Link to="/" className="mb-8 flex items-center justify-center gap-2 text-lg font-extrabold text-slate-900">🏸 Pro<span className="text-primary-600">Venue</span></Link>
        <h1 className="text-2xl font-extrabold text-slate-900">Chào mừng trở lại</h1>
        <p className="mb-7 mt-2 text-sm text-slate-500">Đăng nhập để tiếp tục đặt sân hoặc quản lý hoạt động kinh doanh.</p>
        <form onSubmit={submitLogin} className="space-y-4">
          <Input label="Email" type="email" id="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" />
          <div><Input label="Mật khẩu" type="password" id="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Tối thiểu 4 ký tự" /><div className="mt-1.5 text-right"><button type="button" className="text-xs font-bold text-primary-700">Quên mật khẩu?</button></div></div>
          {error && <p className="rounded-lg bg-red-50 px-3 py-2.5 text-sm text-red-700">{error}</p>}
          <Button className="w-full" type="submit">Đăng nhập</Button>
        </form>
        <div className="my-6 flex items-center gap-3 text-xs text-slate-400"><span className="h-px flex-1 bg-slate-200" />TÀI KHOẢN DEMO<span className="h-px flex-1 bg-slate-200" /></div>
        <div className="grid grid-cols-2 gap-2"><button type="button" onClick={() => fillDemoAccount('customer@example.com')} className="rounded-lg border border-slate-200 px-3 py-2.5 text-xs font-bold text-slate-600 hover:border-primary-300 hover:bg-primary-50">Khách hàng demo</button><button type="button" onClick={() => fillDemoAccount('owner@example.com')} className="rounded-lg border border-slate-200 px-3 py-2.5 text-xs font-bold text-slate-600 hover:border-primary-300 hover:bg-primary-50">Chủ sân demo</button></div>
        <p className="text-sm text-slate-500 mt-4 text-center">
          Chưa có tài khoản?{' '}
          <Link to="/register" className="text-primary-600 font-bold">Đăng ký</Link>
        </p>
      </div>
      </div>
    </div>
  )
}
