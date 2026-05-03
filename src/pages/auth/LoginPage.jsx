import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'

function LoginPage() {
  const navigate = useNavigate()
  const login = useAuthStore((state) => state.login)
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [credentials, setCredentials] = useState({ email: '', password: '' })

  const onChange = (event) => {
    const { name, value } = event.target
    setCredentials((prev) => ({ ...prev, [name]: value }))
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      const result = await login(credentials)
      if (!result.ok) {
        setError(result.message)
        return
      }
      navigate('/dashboard')
    } catch {
      setError('Unable to connect to server.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="auth-layout">
      <section className="auth-card auth-card-compact">
        <p className="auth-eyebrow">EduResolve Admin</p>
        <h1>School Admin Login</h1>
        <p className="auth-copy">Sign in to track and resolve school complaints faster.</p>

        <form onSubmit={onSubmit} className="auth-form auth-form-grid">
          <label className="field-half">
            Admin Email
            <input
              name="email"
              type="email"
              value={credentials.email}
              onChange={onChange}
              placeholder="admin@school.com"
              required
            />
          </label>
          <label className="field-half">
            Password
            <input
              name="password"
              type="password"
              value={credentials.password}
              onChange={onChange}
              minLength={6}
              required
            />
          </label>
          {error ? <p className="form-error field-full">{error}</p> : null}
          <button type="submit" disabled={isSubmitting} className="field-full">
            {isSubmitting ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="auth-footnote">
          New school? <Link to="/signup">Create admin account</Link>
        </p>
      </section>
    </main>
  )
}

export default LoginPage
