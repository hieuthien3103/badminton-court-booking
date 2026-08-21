import { api } from './api'
import type { User } from '../types'

export interface AuthResponse {
  accessToken: string
  user: User
}

export interface RegisterPayload {
  email: string
  password: string
  fullName: string
  phone?: string
  role?: 'CUSTOMER' | 'OWNER'
}

export interface LoginPayload {
  email: string
  password: string
}

export const authService = {
  async register(payload: RegisterPayload): Promise<AuthResponse> {
    const { data } = await api.post<AuthResponse>('/auth/register', payload)
    return data
  },

  async login(payload: LoginPayload): Promise<AuthResponse> {
    const { data } = await api.post<AuthResponse>('/auth/login', payload)
    return data
  },
}