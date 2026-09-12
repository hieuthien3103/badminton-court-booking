import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import { useAuth } from '../../hooks/useAuth'

export function Register() {
  const { register, loading, error } = useAuth()
  const [role, setRole] = useState<'CUSTOMER' | 'OWNER'>('CUSTOMER')
  const [step, setStep] = useState(1)
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [venueName, setVenueName] = useState('')
  const [city, setCity] = useState('')
  const [district, setDistrict] = useState('')
  const [venueAddress, setVenueAddress] = useState('')
  const [courtCount, setCourtCount] = useState('')
  const [depositPercent, setDepositPercent] = useState<50 | 100>(50)
  const [formError, setFormError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string | undefined>>({})

  function validateField(field: string, value: string, message = 'Vui lòng nhập thông tin này') {
    const fieldError = !value.trim()
      ? message
      : field === 'phone' && !/^(0(3|5|7|8|9)\d{8}|\+84(3|5|7|8|9)\d{8})$/.test(value.replace(/[\s-]/g, ''))
        ? 'Số điện thoại không đúng định dạng Việt Nam'
        : undefined
    setFieldErrors((current) => ({ ...current, [field]: fieldError }))
    return !fieldError
  }

  function validateStepOne() {
    const results = [
      validateField('fullName', fullName),
      validateField('phone', phone),
      role === 'OWNER' ? validateField('email', email) : true,
      validateField('password', password, 'Mật khẩu phải có ít nhất 8 ký tự'),
      validateField('confirmPassword', confirmPassword),
    ]
    if (password.length < 8) setFieldErrors((current) => ({ ...current, password: 'Mật khẩu phải có ít nhất 8 ký tự' }))
    if (confirmPassword.length < 8) setFieldErrors((current) => ({ ...current, confirmPassword: 'Mật khẩu phải có ít nhất 8 ký tự' }))
    if (password && confirmPassword && password !== confirmPassword) {
      setFieldErrors((current) => ({ ...current, confirmPassword: 'Mật khẩu xác nhận không khớp' }))
      return false
    }
    return results.every(Boolean) && password.length >= 8 && confirmPassword.length >= 8 && password === confirmPassword
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validateStepOne()) return
    if (role === 'OWNER' && step === 2 && !validateVenueDetails()) return
    setFormError(null)
    register({
      fullName,
      email: role === 'OWNER' ? email : undefined,
      password,
      phone,
      role,
      ...(role === 'OWNER' ? { venueName, city, district, venueAddress, courtCount: courtCount ? Number(courtCount) : undefined, depositPercent } : {}),
    })
  }

  function continueToVenueDetails() {
    if (!validateStepOne()) return
    setFormError(null)
    setStep(2)
  }

  function validateVenueDetails() {
    return [
      validateField('venueName', venueName),
      validateField('city', city),
      validateField('district', district),
      validateField('venueAddress', venueAddress),
    ].every(Boolean)
  }

  return (
    <div className="auth-page min-h-screen flex items-center justify-center px-4 py-8">
      <div className="auth-panel bg-white rounded-card shadow-soft-md p-8 w-full max-w-md">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-primary-600">Tạo tài khoản</p>
            <h1 className="mt-1 text-2xl font-bold text-slate-900">Đăng ký {role === 'OWNER' ? 'đối tác' : 'khách hàng'}</h1>
          </div>
          {role === 'OWNER' && <span className="shrink-0 rounded-full bg-primary-50 px-3 py-1 text-xs font-bold text-primary-700">Bước {step}/2</span>}
        </div>

        {(error || formError) && (
          <div className="bg-red-50 text-red-600 text-sm rounded-control px-4 py-3 mb-4">
            {error || formError}
          </div>
        )}

        <form className="auth-form space-y-4" onSubmit={handleSubmit} autoComplete="on">
          {step === 1 && <div key="account-step" className="auth-step space-y-4">
          <Input
            label="Họ và tên"
            id="fullName"
            placeholder="Nguyễn Văn A"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            onBlur={() => validateField('fullName', fullName)}
            error={fieldErrors.fullName}
            required
          />
          {role === 'OWNER' && <Input
            label="Email nhận hóa đơn và báo cáo"
            type="email"
            id="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => validateField('email', email)}
            error={fieldErrors.email}
            required
          />}
          <Input
            label="Mật khẩu"
            type="password"
            id="password"
            placeholder="Tối thiểu 8 ký tự"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onBlur={() => validateField('password', password, 'Mật khẩu phải có ít nhất 8 ký tự')}
            error={fieldErrors.password}
            required
            minLength={8}
            autoComplete="new-password"
          />
          <Input
            label="Xác nhận mật khẩu"
            type="password"
            id="confirmPassword"
            placeholder="Nhập lại mật khẩu"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            onBlur={() => validateField('confirmPassword', confirmPassword)}
            error={fieldErrors.confirmPassword}
            required
            minLength={8}
            autoComplete="new-password"
          />
          <Input
            label="Số điện thoại"
            type="tel"
            id="phone"
            placeholder="090 123 4567"
            pattern="^(0(3|5|7|8|9)[0-9]{8}|\+84(3|5|7|8|9)[0-9]{8})$"
            title="Nhập số điện thoại Việt Nam, ví dụ 0901234567"
            inputMode="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            onBlur={() => validateField('phone', phone)}
            error={fieldErrors.phone}
            required
          />
          <label className="block text-sm font-medium text-slate-700" htmlFor="role">
            Bạn đăng ký với tư cách
            <select
              id="role"
              value={role}
              onChange={(e) => { setRole(e.target.value as 'CUSTOMER' | 'OWNER'); setStep(1) }}
              className="mt-1 block w-full rounded-control border border-slate-300 bg-white px-3 py-2.5 text-slate-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
            >
              <option value="CUSTOMER">Khách hàng</option>
              <option value="OWNER">Chủ sân / Đối tác</option>
            </select>
          </label>
          </div>}
          {role === 'OWNER' && step === 2 && <div key="venue-step" className="auth-step space-y-4">
            <Input label="Tên sân cầu lông" id="venueName" placeholder="Sport Center Nguyễn Trãi" value={venueName} onChange={(e) => setVenueName(e.target.value)} onBlur={() => validateField('venueName', venueName)} error={fieldErrors.venueName} required />
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Tỉnh / Thành phố" id="city" placeholder="TP. Hồ Chí Minh" value={city} onChange={(e) => setCity(e.target.value)} onBlur={() => validateField('city', city)} error={fieldErrors.city} required />
              <Input label="Quận / Huyện" id="district" placeholder="Quận 1" value={district} onChange={(e) => setDistrict(e.target.value)} onBlur={() => validateField('district', district)} error={fieldErrors.district} required />
            </div>
            <Input label="Địa chỉ chi tiết" id="venueAddress" placeholder="123 Nguyễn Trãi" value={venueAddress} onChange={(e) => setVenueAddress(e.target.value)} onBlur={() => validateField('venueAddress', venueAddress)} error={fieldErrors.venueAddress} required />
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Số lượng sân (tùy chọn)" type="number" min="0" id="courtCount" placeholder="Ví dụ: 6" value={courtCount} onChange={(e) => setCourtCount(e.target.value)} />
              <label className="block text-sm font-medium text-slate-700" htmlFor="depositPercent">Mức cọc mặc định<select id="depositPercent" value={depositPercent} onChange={(e) => setDepositPercent(Number(e.target.value) as 50 | 100)} className="mt-1 block w-full rounded-control border border-slate-300 bg-white px-3 py-2.5 text-slate-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"><option value="50">50%</option><option value="100">100%</option></select></label>
            </div>
            <div className="flex gap-3 pt-1">
              <Button className="flex-1" type="button" variant="outline" onClick={() => setStep(1)}>Quay lại</Button>
              <Button className="flex-1" type="submit" disabled={loading} onClick={(event) => { if (!validateVenueDetails()) event.preventDefault() }}>{loading ? 'Đang tạo tài khoản...' : 'Tạo tài khoản'}</Button>
            </div>
          </div>}
          {role === 'OWNER' && step === 1 ? <Button className="w-full" type="button" onClick={continueToVenueDetails}>Tiếp tục</Button> : null}
          {role === 'CUSTOMER' && <Button className="w-full" type="submit" disabled={loading}>{loading ? 'Đang tạo tài khoản...' : 'Tạo tài khoản'}</Button>}
        </form>

        <p className="text-sm text-slate-500 mt-4 text-center">
          Đã có tài khoản?{' '}
          <Link to="/login" className="text-primary-600 font-medium">Đăng nhập</Link>
        </p>
      </div>
    </div>
  )
}