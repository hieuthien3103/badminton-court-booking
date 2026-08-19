import { Link } from 'react-router-dom'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'

export function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-slate-50 to-white px-4 py-10">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-soft-md p-8 w-full max-w-md">
        <Link to="/" className="mb-8 flex items-center justify-center gap-2 text-lg font-extrabold text-slate-900">🏸 Pro<span className="text-primary-600">Venue</span></Link>
        <h1 className="text-2xl font-extrabold text-slate-900">Chào mừng trở lại</h1>
        <p className="mt-2 mb-7 text-sm text-slate-500">Đăng nhập để quản lý lịch đặt sân của bạn.</p>
        <form className="space-y-4">
          <Input label="Email" type="email" id="email" placeholder="you@example.com" />
          <Input label="Mật khẩu" type="password" id="password" placeholder="••••••••" />
          <Button className="w-full" type="submit">Đăng nhập</Button>
        </form>
        <p className="text-sm text-slate-500 mt-4 text-center">
          Chưa có tài khoản?{' '}
          <Link to="/register" className="text-primary-600 font-bold">Đăng ký</Link>
        </p>
      </div>
    </div>
  )
}
