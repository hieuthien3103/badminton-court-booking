import type { TimeSlot } from '../types'

const courtNames = ['Sân 1', 'Sân 2', 'Sân VIP', 'Sân 3']
// Mỗi slot kéo dài 30 phút: 00:00–00:30, ..., 23:30–24:00.
const hours = Array.from({ length: 48 }, (_, index) => {
  const hour = Math.floor(index / 2).toString().padStart(2, '0')
  const minute = index % 2 === 0 ? '00' : '30'
  return `${hour}:${minute}`
})

// Random trạng thái mẫu — sau này thay bằng dữ liệu thật từ API
function randomStatus(): TimeSlot['status'] {
  const r = Math.random()
  if (r < 0.15) return 'booked'
  if (r < 0.2) return 'locked'
  if (r < 0.25) return 'event'
  return 'available'
}

export const timeSlots: TimeSlot[] = courtNames.flatMap((courtName, ci) =>
  hours.map((time) => ({
    courtId: `court-${ci + 1}`,
    courtName,
    time,
    status: randomStatus(),
  }))
)

export const timeSlotHours = hours
export const timeSlotCourts = courtNames.map((name, i) => ({ id: `court-${i + 1}`, name }))
