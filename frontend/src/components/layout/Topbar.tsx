import { useAuth } from '../../hooks/useAuth'

interface TopbarProps {
  userName?: string
}

export function Topbar({ userName }: TopbarProps) {
  const { user, logout } = useAuth()

  function handleLogout() {
    logout()
  }

  const displayName = user?.fullName ?? userName ?? 'Người dùng'

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">
      <div className="text-sm text-slate-500">Xin chào</div>
      <div className="flex items-center gap-2 sm:gap-4">
        <button type="button" aria-label="Xem thông báo" className="inline-flex min-h-11 items-center justify-center rounded-lg px-2 text-xs font-bold text-slate-500 hover:bg-slate-50 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400">Thông báo</button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-sm font-semibold">
            {displayName.charAt(0).toUpperCase()}
          </div>
          <span className="hidden text-sm font-medium text-slate-700 sm:inline">{displayName}</span>
          <button type="button" onClick={handleLogout} title="Đăng xuất" className="ml-2 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-600 hover:border-red-200 hover:bg-red-50 hover:text-red-700"><span aria-hidden="true">↪</span> Đăng xuất</button>
        </div>
      </div>
    </header>
  )
}