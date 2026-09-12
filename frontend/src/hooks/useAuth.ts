import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { authService } from '../services/authService'
import type { RegisterPayload, LoginPayload } from '../services/authService'
import type { User } from '../types'

function getStoredUser(): User | null {
  const raw = localStorage.getItem('user') ?? sessionStorage.getItem('user')
  return raw ? JSON.parse(raw) : null
}

export function useAuth() {
  const navigate = useNavigate()
  const [user, setUser] = useState<User | null>(getStoredUser())
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const persistSession = (accessToken: string, user: User, remember: boolean) => {
    const storage = remember ? localStorage : sessionStorage
    const otherStorage = remember ? sessionStorage : localStorage
    otherStorage.removeItem('accessToken')
    otherStorage.removeItem('user')
    storage.setItem('accessToken', accessToken)
    storage.setItem('user', JSON.stringify(user))
    setUser(user)
  }

  const extractErrorMessage = (err: unknown, fallback: string): string => {
    if (axios.isAxiosError(err)) {
      const message = err.response?.data?.message
      if (Array.isArray(message)) return message.join(', ')
      if (typeof message === 'string') return message
    }
    return fallback
  }

  const register = useCallback(
    async (payload: RegisterPayload) => {
      setLoading(true)
      setError(null)
      try {
        const res = await authService.register(payload)
        persistSession(res.accessToken, res.user, true)
        navigate('/')
      } catch (err) {
        setError(extractErrorMessage(err, 'Đăng ký thất bại, vui lòng thử lại'))
      } finally {
        setLoading(false)
      }
    },
    [navigate],
  )

  const login = useCallback(
    async (payload: LoginPayload, remember = false) => {
      setLoading(true)
      setError(null)
      try {
        const res = await authService.login(payload)
        persistSession(res.accessToken, res.user, remember)
        navigate('/')
      } catch (err) {
        setError(extractErrorMessage(err, 'Đăng nhập thất bại, vui lòng thử lại'))
      } finally {
        setLoading(false)
      }
    },
    [navigate],
  )

  const logout = useCallback(() => {
    localStorage.removeItem('accessToken')
    localStorage.removeItem('user')
    sessionStorage.removeItem('accessToken')
    sessionStorage.removeItem('user')
    setUser(null)
    navigate('/login')
  }, [navigate])

  return { user, loading, error, register, login, logout }
}