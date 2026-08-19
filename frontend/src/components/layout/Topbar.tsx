interface TopbarProps {
  userName: string
}

export function Topbar({ userName }: TopbarProps) {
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
        </div>
      </div>
    </header>
  )
}