import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import { useAuth } from '../../hooks/useAuth'

export function Login() {
  const { login, loading, error } = useAuth()
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(false)
  const [fieldErrors, setFieldErrors] = useState<{ identifier?: string; password?: string }>({})

  function validateField(field: 'identifier' | 'password', value: string) {
    const message = !value.trim()
      ? 'Vui lòng nhập thông tin này'
      : field === 'password' && value.length < 8
        ? 'Mật khẩu phải có ít nhất 8 ký tự'
        : undefined
    setFieldErrors((current) => ({ ...current, [field]: message }))
    return !message
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const identifierValid = validateField('identifier', identifier)
    const passwordValid = validateField('password', password)
    if (!identifierValid || !passwordValid) return
    login({ identifier, password }, remember)
  }

  return (
    <div className="auth-page min-h-screen flex items-center justify-center px-4 py-8">
      <div className="auth-panel bg-white rounded-card shadow-soft-md p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-slate-900 mb-6">Đăng nhập</h1>

        {error && (
          <div className="bg-red-50 text-red-600 text-sm rounded-control px-4 py-3 mb-4">
            {error}
          </div>
        )}

        <form className="auth-form space-y-4" onSubmit={handleSubmit} autoComplete="on">
          <Input
            label="Số điện thoại hoặc email"
            type="text"
            id="identifier"
            placeholder="090 123 4567 hoặc you@example.com"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            onBlur={() => validateField('identifier', identifier)}
            error={fieldErrors.identifier}
            required
          />
          <div className="relative">
            <Input
              label="Mật khẩu"
              type={showPassword ? 'text' : 'password'}
              id="password"
              placeholder="Tối thiểu 8 ký tự"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onBlur={() => validateField('password', password)}
              error={fieldErrors.password}
              required
              minLength={8}
              autoComplete="current-password"
            />
            <button type="button" onClick={() => setShowPassword((visible) => !visible)} className="absolute right-3 top-8 rounded px-2 py-1 text-xs font-bold text-slate-500 hover:bg-slate-100" aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}>
              {showPassword ? 'Ẩn' : 'Hiện'}
            </button>
          </div>
          <div className="flex items-center justify-between gap-3 text-sm">
            <label className="flex items-center gap-2 text-slate-600">
              <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="size-4 accent-primary-600" />
              Ghi nhớ đăng nhập
            </label>
            <button type="button" className="font-semibold text-primary-600 hover:text-primary-700">Quên mật khẩu?</button>
          </div>
          <Button className="w-full" type="submit" disabled={loading}>
            {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
          </Button>
        </form>

        <p className="text-sm text-slate-500 mt-4 text-center">
          Chưa có tài khoản?{' '}
          <Link to="/register" className="text-primary-600 font-medium">Đăng ký</Link>
        </p>
      </div>
    </div>
  )
}