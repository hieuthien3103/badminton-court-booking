import { useNavigate } from 'react-router-dom'

interface TopbarProps {
  userName: string
}

export function Topbar({ userName }: TopbarProps) {
  const navigate = useNavigate()

  function handleLogout() {
    localStorage.removeItem('provenue_user')
    navigate('/login')
  }

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-40">
      <div className="text-slate-500 text-sm">Xin chào 👋</div>
      <div className="flex items-center gap-4">
        <button className="text-slate-500 hover:text-slate-700">🔔</button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-sm font-semibold">
            {userName.charAt(0)}
          </div>
          <span className="text-sm font-medium text-slate-700">{userName}</span>
          <button type="button" onClick={handleLogout} title="Đăng xuất" className="ml-2 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-600 hover:border-red-200 hover:bg-red-50 hover:text-red-700"><span aria-hidden="true">↪</span> Đăng xuất</button>
        </div>
      </div>
    </header>
  )
}