import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import '../styles/Register.css'

export default function DoctorRegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', specialization: '', license: '' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const API_URL = 'http://localhost:4000'

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleRegister = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    if (!form.name) return setError('Name is required')
    if (!form.email && !form.phone) return setError('Email or phone is required')
    setLoading(true)
    try {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, phone: form.phone, password: form.password, userType: 'doctor', role: 'doctor', specialization: form.specialization, license: form.license })
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Registration failed')
      // Auto-login when token returned
      if (data.token && data.user) {
        login(data.user, data.token)
        setSuccess('Registered and signed in — redirecting...')
        setTimeout(() => navigate('/doctor-dashboard'), 1100)
      } else {
        setSuccess('Registration successful — please login')
        setTimeout(() => navigate('/login/doctor'), 1200)
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="register-container">
      <div className="register-bg-decoration" />
      <div className="register-content">
        <div className="register-card">
          <div className="register-header">
            <h1 className="register-title">Doctor Registration</h1>
            <p className="register-subtitle">Create your practitioner account</p>
          </div>

          {error && <div className="alert alert-error"><span className="alert-icon">❌</span><div className="alert-content">{error}</div></div>}
          {success && <div className="alert alert-success"><span className="alert-icon">✅</span><div className="alert-content">{success}</div></div>}

          <form className="register-form" onSubmit={handleRegister}>
            <div className="form-group">
              <label htmlFor="name">Full name</label>
              <input id="name" name="name" className="form-input" value={form.name} onChange={handleChange} disabled={loading} />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" className="form-input" value={form.email} onChange={handleChange} disabled={loading} />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone</label>
              <input id="phone" name="phone" type="tel" className="form-input" value={form.phone} onChange={handleChange} disabled={loading} />
            </div>

            <div className="form-group">
              <label htmlFor="specialization">Specialization</label>
              <input id="specialization" name="specialization" className="form-input" value={form.specialization} onChange={handleChange} disabled={loading} />
            </div>

            <div className="form-group">
              <label htmlFor="license">Medical license #</label>
              <input id="license" name="license" className="form-input" value={form.license} onChange={handleChange} disabled={loading} />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input id="password" name="password" type="password" className="form-input" value={form.password} onChange={handleChange} disabled={loading} />
            </div>

            <button type="submit" className="btn-register" disabled={loading}>{loading ? 'Registering...' : 'Create account'}</button>
          </form>

          <div className="register-footer">
            <p>Already registered? <Link to="/login/doctor" className="login-link">Sign in</Link></p>
          </div>
        </div>

        <div className="register-info-panel">
          <div className="info-content">
            <h2>Why register?</h2>
            <div className="info-list">
              <div className="info-item"><span className="info-icon">🔒</span><span>Secure access to patient records</span></div>
              <div className="info-item"><span className="info-icon">📅</span><span>Manage your consultations & schedule</span></div>
              <div className="info-item"><span className="info-icon">📋</span><span>Prescribe and verify medications</span></div>
              <div className="info-item"><span className="info-icon">📱</span><span>Receive appointment messages</span></div>
            </div>
            <p className="info-footer">Only verified medical practitioners may register.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
