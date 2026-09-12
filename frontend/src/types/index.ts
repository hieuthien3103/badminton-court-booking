export interface Sport {
  id: string
  name: string
  icon: string
  color: string
  minPlayers: number
}

export interface Venue {
  id: string
  name: string
  address: string
  city: string
  description?: string
  images: string[]
  rating: number
  reviewCount: number
  sportIds: string[]
  courts: Court[]
  priceFrom: number
  latitude: number
  longitude: number
}

export interface Court {
  id: string
  venueId: string
  name: string
  sportId: string
  pricePerHour: number
}

export interface Booking {
  id: string
  courtId: string
  venueName: string
  courtName: string
  customerId: string
  startTime: string
  endTime: string
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED'
  totalPrice: number
}

export interface User {
  id: string
  email: string | null
  fullName: string
  role: 'CUSTOMER' | 'OWNER' | 'ADMIN'
  avatarUrl?: string
}

export type SlotStatus = 'available' | 'booked' | 'locked' | 'event'

export interface TimeSlot {
  courtId: string
  courtName: string
  time: string
  status: SlotStatus
}
