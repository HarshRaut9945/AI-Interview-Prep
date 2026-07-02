import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

const Register = () => {
  const navigate = useNavigate()
  const { loading: authLoading, handleRegister } = useAuth()
  const [formData, setFormData] = useState({ username: '', email: '', password: '' })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')

    try {
      await handleRegister(formData)
      navigate('/login')
    } catch (err) {
      setError('Registration failed. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (authLoading || submitting) {
    return (
      <main>
        <h1>Loading.......</h1>
      </main>
    )
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-header">
          <span className="form-eyebrow">Create account</span>
          <h1 className="form-title">Register for YT GenAI</h1>
          <p className="form-subtitle">
            Build your account and start generating AI-powered content in minutes.
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {error && <p className="form-error">{error}</p>}
          <div className="input-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Choose a username"
            />
          </div>
          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
            />
          </div>
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create a password"
            />
          </div>
          <button type="submit" className="button primary-button" disabled={submitting}>
            Register
          </button>
        </form>

        <div className="auth-footer">
          <p className="form-note">Already a member?</p>
          <Link className="auth-redirect" to="/login">
            Login here
          </Link>
        </div>
      </section>
    </main>
  )
}

export default Register
