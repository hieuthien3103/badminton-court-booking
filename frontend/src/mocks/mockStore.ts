import { users as seedUsers } from './users'
import { bookings as seedBookings } from './bookings'
import type { Booking } from '../types'

type StoredUser = (typeof seedUsers)[number] & { phone?: string; birthday?: string; avatarName?: string; joinedAt?: string }
type OwnerApplication = { id: string; name: string; venue: string; phone: string; submitted: string; documents: string; status: 'PENDING' | 'APPROVED' | 'REJECTED' }
type CheckIn = { code: string; customer: string; phone: string; court: string; time: string; checkedIn: boolean }
type Post = { id: string; title: string; venue: string; status: 'DRAFT' | 'PUBLISHED'; createdAt: string }

export type MockData = { users: StoredUser[]; bookings: Booking[]; ownerApplications: OwnerApplication[]; checkIns: CheckIn[]; posts: Post[] }

const storageKey = 'provenue_mock_data'

const initialData: MockData = {
  users: seedUsers.map((user, index) => ({ ...user, joinedAt: ['2026-08-12', '2026-08-14', '2026-08-16'][index] ?? '2026-08-20' })),
  bookings: seedBookings,
  ownerApplications: [
    { id: 'owner-001', name: 'Phạm Minh Đức', venue: 'Sân thể thao Quận 7', phone: '090 555 6677', submitted: '20/08/2026', documents: 'Đủ 2 mặt CCCD', status: 'PENDING' },
    { id: 'owner-002', name: 'Võ Thùy Linh', venue: 'Pickleball Riverside', phone: '091 777 8899', submitted: '19/08/2026', documents: 'Đủ 2 mặt CCCD', status: 'PENDING' },
    { id: 'owner-003', name: 'Đặng Quốc Huy', venue: 'Football Arena Tân Bình', phone: '098 222 3344', submitted: '18/08/2026', documents: 'Thiếu mặt sau CCCD', status: 'PENDING' },
  ],
  checkIns: [
    { code: 'PV-240820-018', customer: 'Nguyễn Minh Anh', court: 'Sân 01', time: '18:00 - 19:00', phone: '090 123 4567', checkedIn: false },
    { code: 'PV-240820-019', customer: 'Trần Quốc Bảo', court: 'Sân 03', time: '19:00 - 20:00', phone: '091 234 5678', checkedIn: false },
    { code: 'PV-240820-020', customer: 'Lê Hoàng Nam', court: 'Sân 02', time: '20:00 - 21:00', phone: '098 345 6789', checkedIn: true },
  ],
  posts: [
    { id: 'post-001', title: 'Ưu đãi tháng 8 - giảm 20%', venue: 'Sân cầu lông Thành Công', status: 'PUBLISHED', createdAt: '2 ngày trước' },
    { id: 'post-002', title: 'Mở thêm sân mới tại Quận 1', venue: 'Sân cầu lông Thành Công', status: 'DRAFT', createdAt: '5 ngày trước' },
  ],
}

function readData(): MockData {
  const stored = localStorage.getItem(storageKey)
  if (!stored) {
    localStorage.setItem(storageKey, JSON.stringify(initialData))
    return initialData
  }
  try {
    const parsed = JSON.parse(stored) as Partial<MockData>
    const migrated: MockData = {
      users: parsed.users ?? initialData.users,
      bookings: parsed.bookings ?? initialData.bookings,
      ownerApplications: parsed.ownerApplications ?? initialData.ownerApplications,
      checkIns: parsed.checkIns ?? initialData.checkIns,
      posts: parsed.posts ?? initialData.posts,
    }
    localStorage.setItem(storageKey, JSON.stringify(migrated))
    return migrated
  } catch {
    localStorage.setItem(storageKey, JSON.stringify(initialData))
    return initialData
  }
}

export function getMockData() {
  return readData()
}

export function updateMockData(updater: (data: MockData) => MockData) {
  const nextData = updater(readData())
  localStorage.setItem(storageKey, JSON.stringify(nextData))
  window.dispatchEvent(new CustomEvent('provenue-mock-updated'))
  return nextData
}

export function subscribeToMockData(listener: () => void) {
  const handleStorage = () => listener()
  window.addEventListener('storage', handleStorage)
  window.addEventListener('provenue-mock-updated', handleStorage)
  return () => {
    window.removeEventListener('storage', handleStorage)
    window.removeEventListener('provenue-mock-updated', handleStorage)
  }
}
