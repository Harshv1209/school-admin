import { create } from 'zustand'
import { useAuthStore } from './authStore'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000'

const authHeaders = (extra = {}) => {
  const admin = useAuthStore.getState().admin
  return {
    ...extra,
    'x-admin-email': admin?.email || '',
  }
}

const parseJsonSafely = async (response) => {
  try {
    return await response.json()
  } catch {
    return {}
  }
}

export const useStudentsStore = create((set, get) => ({
  students: [],
  loading: false,
  error: '',

  fetchStudents: async () => {
    set({ loading: true, error: '' })
    try {
      const res = await fetch(`${API_BASE_URL}/api/students`, {
        headers: authHeaders(),
      })
      const data = await parseJsonSafely(res)
      if (!res.ok) {
        set({ loading: false, error: data.message || 'Failed to load students.' })
        return
      }
      set({ students: data.students || [], loading: false })
    } catch {
      set({ loading: false, error: 'Cannot reach backend.' })
    }
  },

  createStudent: async (payload) => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/students`, {
        method: 'POST',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify(payload),
      })
      const data = await parseJsonSafely(res)
      if (!res.ok) return { ok: false, message: data.message || 'Create failed.' }
      set({ students: [data.student, ...get().students] })
      return { ok: true }
    } catch {
      return { ok: false, message: 'Cannot reach backend.' }
    }
  },

  updateStudent: async (id, payload) => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/students/${id}`, {
        method: 'PUT',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify(payload),
      })
      const data = await parseJsonSafely(res)
      if (!res.ok) return { ok: false, message: data.message || 'Update failed.' }
      set({
        students: get().students.map((s) => (s.id === id ? data.student : s)),
      })
      return { ok: true }
    } catch {
      return { ok: false, message: 'Cannot reach backend.' }
    }
  },

  deleteStudent: async (id) => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/students/${id}`, {
        method: 'DELETE',
        headers: authHeaders(),
      })
      const data = await parseJsonSafely(res)
      if (!res.ok) return { ok: false, message: data.message || 'Delete failed.' }
      set({ students: get().students.filter((s) => s.id !== id) })
      return { ok: true }
    } catch {
      return { ok: false, message: 'Cannot reach backend.' }
    }
  },

  importStudents: async (file) => {
    try {
      const form = new FormData()
      form.append('file', file)
      const res = await fetch(`${API_BASE_URL}/api/students/import`, {
        method: 'POST',
        headers: authHeaders(),
        body: form,
      })
      const data = await parseJsonSafely(res)
      if (!res.ok) return { ok: false, message: data.message || 'Import failed.' }
      await get().fetchStudents()
      return { ok: true, summary: data }
    } catch {
      return { ok: false, message: 'Cannot reach backend.' }
    }
  },
}))
