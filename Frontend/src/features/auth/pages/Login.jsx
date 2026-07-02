import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import '../auth.form.scss'

import { useAuth } from '../hooks/useAuth'

const Login = () => {
  const navigate = useNavigate()
  const { loading: authLoading, handleLogin } = useAuth()
  const [formData, setFormData] = useState({ email: '', password: '' })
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
      await handleLogin(formData)
      navigate('/interview')
    } catch (err) {
      setError('Login failed. Please check your email and password.')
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
          <span className="form-eyebrow">Welcome back</span>
          <h1 className="form-title">Login to your account</h1>
          <p className="form-subtitle">
            Enter your credentials to access your YT GenAI dashboard and manage your videos.
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {error && <p className="form-error">{error}</p>}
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
              placeholder="Enter your password"
            />
          </div>
          <button type="submit" className="button primary-button" disabled={submitting}>
            Login
          </button>
        </form>

        <div className="auth-footer">
          <p className="form-note">No account yet?</p>
          <Link className="auth-redirect" to="/register">
            Create one now
          </Link>
        </div>
      </section>
    </main>
  )
}

export default Login
