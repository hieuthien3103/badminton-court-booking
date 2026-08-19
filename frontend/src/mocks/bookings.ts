import type { Booking } from '../types'

export const bookings: Booking[] = [
  {
    id: 'b1',
    courtId: 'c1',
    venueName: 'Sân cầu lông Thành Công',
    courtName: 'Sân số 1',
    customerId: 'u1',
    startTime: '2026-08-20T18:00:00',
    endTime: '2026-08-20T19:00:00',
    status: 'CONFIRMED',
    totalPrice: 80000,
  },
  {
    id: 'b2',
    courtId: 'c3',
    venueName: 'Sân cầu lông Phú Nhuận Arena',
    courtName: 'Sân A',
    customerId: 'u1',
    startTime: '2026-08-22T20:00:00',
    endTime: '2026-08-22T21:00:00',
    status: 'PENDING',
    totalPrice: 70000,
  },
]