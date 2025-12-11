import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import '../styles/Login.css'

export default function DoctorLoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const API_URL = 'http://localhost:4000'

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    if (!email) {
      setError('Email is required')
      return
    }
    setLoading(true)
    try {
      const res = await fetch(`${API_URL}/auth/login-or-register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, phone: '', name: '', userType: 'doctor', role: 'doctor', password })
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Login failed')
      login(data.user, data.token)
      setSuccess('Login successful — redirecting...')
      setTimeout(() => navigate('/doctor-dashboard'), 900)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={`login-container login-doctor`}>
      <div className="login-bg-decoration" />

      <div className="login-content">
        <div className="login-card">
          <div className="login-header">
            <div className="login-logo">👨‍⚕️</div>
            <h1 className="login-title">Doctor Portal</h1>
            <p className="login-subtitle">Sign in to manage consultations and patients</p>
          </div>

          {error && (
            <div className="alert alert-error"><span className="alert-icon">❌</span><div className="alert-content">{error}</div></div>
          )}
          {success && (
            <div className="alert alert-success"><span className="alert-icon">✅</span><div className="alert-content">{success}</div></div>
          )}

          <form className="login-form" onSubmit={handleLogin}>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" className="form-input" placeholder="you@clinic.org" value={email} onChange={(e) => setEmail(e.target.value)} disabled={loading} />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input id="password" type="password" className="form-input" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} disabled={loading} />
            </div>

            <button type="submit" className="btn-login" disabled={loading}>{loading ? 'Signing in...' : 'Sign in'}</button>
          </form>

          <div className="login-footer">
            <p>New here? <Link to="/register/doctor" className="signup-link">Create a doctor account</Link></p>
          </div>
        </div>

        <div className="login-info-panel">
          <div className="info-content">
            <h2>Doctor Tools</h2>
            <div className="info-list">
              <div className="info-item"><span className="info-icon">✓</span><span>Manage patient consultations</span></div>
              <div className="info-item"><span className="info-icon">✓</span><span>Prescribe and verify medications</span></div>
              <div className="info-item"><span className="info-icon">✓</span><span>Access patient records securely</span></div>
              <div className="info-item"><span className="info-icon">✓</span><span>Schedule follow-ups and telemedicine</span></div>
            </div>
            <p className="info-footer">Secure access for registered medical practitioners.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
