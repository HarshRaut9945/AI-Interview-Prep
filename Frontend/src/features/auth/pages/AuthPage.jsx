import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import '../auth.form.scss'
import { useAuth } from '../hooks/useAuth'

const AuthPage = ({ mode }) => {
  const navigate = useNavigate()
  const { loading: authLoading, handleLogin, handleRegister } = useAuth()
  const isRegister = mode === 'register'
  const [formData, setFormData] = useState(
    isRegister
      ? { username: '', email: '', password: '' }
      : { email: '', password: '' }
  )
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
      if (isRegister) {
        await handleRegister(formData)
        navigate('/login')
      } else {
        await handleLogin(formData)
        navigate('/interview')
      }
    } catch (err) {
      setError(
        isRegister
          ? 'Registration failed. Please try again.'
          : 'Login failed. Please check your credentials.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  const title = isRegister ? 'Register for YT GenAI' : 'Login to your account'
  const subtitle = isRegister
    ? 'Build your account and start generating AI-powered content in minutes.'
    : 'Enter your credentials to access your YT GenAI dashboard and manage your videos.'
  const buttonText = isRegister ? 'Register' : 'Login'
  const alternateText = isRegister ? 'Already a member?' : 'No account yet?'
  const alternateLink = isRegister ? '/login' : '/register'
  const alternateLinkText = isRegister ? 'Login here' : 'Create one now'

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
          <span className="form-eyebrow">{isRegister ? 'Create account' : 'Welcome back'}</span>
          <h1 className="form-title">{title}</h1>
          <p className="form-subtitle">{subtitle}</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {error && <p className="form-error">{error}</p>}

          {isRegister && (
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
          )}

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
              placeholder={isRegister ? 'Create a password' : 'Enter your password'}
            />
          </div>

          <button type="submit" className="button primary-button" disabled={submitting}>
            {buttonText}
          </button>
        </form>

        <div className="auth-footer">
          <p className="form-note">{alternateText}</p>
          <Link className="auth-redirect" to={alternateLink}>
            {alternateLinkText}
          </Link>
        </div>
      </section>
    </main>
  )
}

export default AuthPage
