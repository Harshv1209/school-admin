import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'

function SignupPage() {
  const navigate = useNavigate()
  const signup = useAuthStore((state) => state.signup)
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    schoolName: '',
    schoolCode: '',
    contactNumber: '',
    email: '',
    password: '',
    location: {
      addressLine: '',
      block: '',
      city: '',
      district: '',
      state: '',
      postalCode: '',
      country: '',
    },
  })

  const onChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const onLocationChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({
      ...prev,
      location: {
        ...prev.location,
        [name]: value,
      },
    }))
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      const result = await signup(formData)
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
      <section className="auth-card auth-card-wide">
        <p className="auth-eyebrow">EduResolve Admin</p>
        <h1>Create School Admin Account</h1>
        <p className="auth-copy">Set up your school workspace to manage student complaints smartly.</p>

        <form onSubmit={onSubmit} className="auth-form auth-form-grid">
          <label className="field-half">
            School Name
            <input
              name="schoolName"
              type="text"
              value={formData.schoolName}
              onChange={onChange}
              placeholder="Green Valley School"
              required
            />
          </label>
          <label className="field-half">
            School Code
            <input
              name="schoolCode"
              type="text"
              value={formData.schoolCode}
              onChange={onChange}
              placeholder="GVS-001"
              required
            />
          </label>
          <label className="field-half">
            School Contact Number
            <input
              name="contactNumber"
              type="tel"
              value={formData.contactNumber}
              onChange={onChange}
              placeholder="+91 98765 43210"
              required
            />
          </label>
          <label className="field-half">
            Admin Email
            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={onChange}
              placeholder="admin@school.com"
              required
            />
          </label>
          <label className="field-full">
            Complete Address
            <input
              name="addressLine"
              type="text"
              value={formData.location.addressLine}
              onChange={onLocationChange}
              placeholder="123 Main Street, Near Central Park"
              required
            />
          </label>
          <label className="field-half">
            Block
            <input
              name="block"
              type="text"
              value={formData.location.block}
              onChange={onLocationChange}
              placeholder="Block A"
              required
            />
          </label>
          <label className="field-half">
            City
            <input
              name="city"
              type="text"
              value={formData.location.city}
              onChange={onLocationChange}
              placeholder="Bhopal"
              required
            />
          </label>
          <label className="field-half">
            District
            <input
              name="district"
              type="text"
              value={formData.location.district}
              onChange={onLocationChange}
              placeholder="Bhopal"
              required
            />
          </label>
          <label className="field-half">
            State
            <input
              name="state"
              type="text"
              value={formData.location.state}
              onChange={onLocationChange}
              placeholder="Madhya Pradesh"
              required
            />
          </label>
          <label className="field-half">
            Postal Code
            <input
              name="postalCode"
              type="text"
              value={formData.location.postalCode}
              onChange={onLocationChange}
              placeholder="462001"
              required
            />
          </label>
          <label className="field-half">
            Country
            <input
              name="country"
              type="text"
              value={formData.location.country}
              onChange={onLocationChange}
              placeholder="India"
              required
            />
          </label>
          <label className="field-half">
            Password
            <input
              name="password"
              type="password"
              value={formData.password}
              onChange={onChange}
              minLength={6}
              required
            />
          </label>

          {error ? <p className="form-error field-full">{error}</p> : null}
          <button type="submit" disabled={isSubmitting} className="field-full">
            {isSubmitting ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p className="auth-footnote">
          Already registered? <Link to="/login">Login here</Link>
        </p>
      </section>
    </main>
  )
}

export default SignupPage
