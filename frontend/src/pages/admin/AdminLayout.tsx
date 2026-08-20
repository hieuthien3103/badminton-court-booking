import type { ReactNode } from 'react'
import { Sidebar } from '../../components/layout/Sidebar'
import { Topbar } from '../../components/layout/Topbar'

const navigation = [
  { label: 'Tổng quan', path: '/admin', icon: '⌂' },
  { label: 'Duyệt chủ sân', path: '/admin/venues', icon: '✓' },
  { label: 'Người dùng', path: '/admin/users', icon: '♙' },
  { label: 'Báo cáo', path: '/admin/reports', icon: '↗' },
  { label: 'Đánh giá', path: '/admin/reviews', icon: '★' },
  { label: 'Cài đặt hệ thống', path: '/admin/settings', icon: '⚙' },
]

export function AdminLayout({ children }: { children: ReactNode }) {
  return <div className="min-h-screen bg-slate-50 text-slate-900 md:flex"><Sidebar items={navigation} /><div className="min-w-0 flex-1"><Topbar userName="Admin System" /><main className="mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">{children}</main></div></div>
}
