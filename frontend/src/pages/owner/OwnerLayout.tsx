import type { ReactNode } from 'react'
import { Sidebar } from '../../components/layout/Sidebar'
import { Topbar } from '../../components/layout/Topbar'

const ownerNavigation = [
  { label: 'Tổng quan', path: '/owner', icon: '⌂' },
  { label: 'Quản lý sân', path: '/owner/venues', icon: '▦' },
  { label: 'Đăng bài', path: '/owner/posts', icon: '✎' },
  { label: 'Check-in', path: '/owner/check-in', icon: '✓' },
  { label: 'Lịch đặt sân', path: '/owner/bookings', icon: '◷' },
  { label: 'Doanh thu', path: '/owner/revenue', icon: '↗' },
]

export function OwnerLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 md:flex">
      <Sidebar items={ownerNavigation} />
      <div className="min-w-0 flex-1">
        <Topbar userName="Minh Nguyễn" />
        <main className="mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  )
}
