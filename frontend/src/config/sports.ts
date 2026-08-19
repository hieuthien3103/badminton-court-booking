import type { Sport } from '../types'

export const sports: Sport[] = [
  { id: 'badminton', name: 'Cầu lông', icon: '🏸', color: 'primary', minPlayers: 2 },
  { id: 'volleyball', name: 'Bóng chuyền', icon: '🏐', color: 'amber', minPlayers: 6 },
  { id: 'basketball', name: 'Bóng rổ', icon: '🏀', color: 'orange', minPlayers: 5 },
  { id: 'football', name: 'Bóng đá', icon: '⚽', color: 'green', minPlayers: 5 },
  { id: 'pickleball', name: 'Pickleball', icon: '🏓', color: 'pink', minPlayers: 2 },
  { id: 'tennis', name: 'Tennis', icon: '🎾', color: 'lime', minPlayers: 2 },
]

export const getSportById = (id: string) => sports.find((s) => s.id === id)
