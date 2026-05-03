import { create } from 'zustand'

const STORAGE_KEY = 'school-admin-auth'
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000'

const parseJsonSafely = async (response) => {
  try {
    return await response.json()
  } catch {
    return {}
  }
}

const getInitialState = () => {
  const fallback = { admin: null, isAuthenticated: false }
  const storedAuth = localStorage.getItem(STORAGE_KEY)
  if (!storedAuth) return fallback

  try {
    return JSON.parse(storedAuth)
  } catch {
    return fallback
  }
}

export const useAuthStore = create((set) => ({
  ...getInitialState(),
  signup: async ({ schoolName, schoolCode, contactNumber, email, password, location }) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/admin/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          schoolName,
          schoolCode,
          contactNumber,
          email,
          password,
          location,
        }),
      })

      const data = await parseJsonSafely(response)
      if (!response.ok) {
        return { ok: false, message: data.message || 'Signup failed.' }
      }

      const payload = { admin: data.admin, isAuthenticated: true }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
      set(payload)
      return { ok: true }
    } catch {
      return {
        ok: false,
        message: 'Cannot reach backend. Start server on http://localhost:4000.',
      }
    }
  },
  login: async ({ email, password }) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      const data = await parseJsonSafely(response)
      if (!response.ok) {
        return { ok: false, message: data.message || 'Login failed.' }
      }

      const nextState = { admin: data.admin, isAuthenticated: true }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState))
      set(nextState)
      return { ok: true }
    } catch {
      return {
        ok: false,
        message: 'Cannot reach backend. Start server on http://localhost:4000.',
      }
    }
  },
  logout: () => {
    const nextState = { admin: getInitialState().admin, isAuthenticated: false }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState))
    set(nextState)
  },
}))
