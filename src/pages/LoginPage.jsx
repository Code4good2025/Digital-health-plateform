import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import '../styles/Login.css'

export default function LoginPage({ dashboardType = 'patient' }) {
  const [phone, setPhone] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [userType, setUserType] = useState('admin')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const API_URL = 'http://localhost:4000'

  const handleLogin = async (e) => {
    e.preventDefault()
    
    // Validate input
    if (!phone && !email) {
      setError('Phone number or email is required')
      return
    }

    setLoading(true)
    setError('')
    setSuccess('')

    try {
      const res = await fetch(`${API_URL}/auth/login-or-register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
            phone: phone || email,
            name,
            email,
            password,
            userType: dashboardType === 'clinic' ? userType : undefined,
            role: dashboardType
          })
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Login failed')
      }

      // Save auth data
      login(data.user, data.token)
      setSuccess('Login successful! Redirecting...')

      // Redirect based on actual user type from backend response
      setTimeout(() => {
        const userType = data.user.userType || dashboardType
        if (userType === 'clinic') {
          navigate('/clinic-dashboard')
        } else if (userType === 'ministry') {
          navigate('/ministry')
        } else {
          navigate('/patient')
        }
      }, 1000)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const getDashboardTitle = () => {
    if (dashboardType === 'clinic') return 'Clinic Admin'
    if (dashboardType === 'ministry') return 'Ministry Analytics'
    return 'Patient Portal'
  }

  const getDashboardIcon = () => {
    if (dashboardType === 'clinic') return '🏥'
    if (dashboardType === 'ministry') return '📊'
    return '👤'
  }

  const getDashboardColor = () => {
    if (dashboardType === 'clinic') return 'clinic'
    if (dashboardType === 'ministry') return 'ministry'
    return 'patient'
  }

  return (
    <div className={`login-container login-${getDashboardColor()}`}>
      {/* Background Decoration */}
      <div className="login-bg-decoration"></div>

      {/* Main Content */}
      <div className="login-content">
        {/* Login Card */}
        <div className="login-card">
          {/* Header */}
          <div className="login-header">
            <div className="login-logo">{getDashboardIcon()}</div>
            <h1 className="login-title">{getDashboardTitle()}</h1>
            <p className="login-subtitle">Digital Health Platform</p>
          </div>

          {/* Alert Messages */}
          {error && (
            <div className="alert alert-error">
              <span className="alert-icon">❌</span>
              <div className="alert-content">{error}</div>
            </div>
          )}
          {success && (
            <div className="alert alert-success">
              <span className="alert-icon">✅</span>
              <div className="alert-content">{success}</div>
            </div>
          )}

          {/* Form */}
          <form className="login-form" onSubmit={handleLogin}>
            <div className="form-group">
              <label htmlFor="phone">Phone Number or Email</label>
              <input
                id="phone"
                type="text"
                placeholder="Phone: +232XXXXXXX or Email"
                value={phone || email}
                onChange={(e) => {
                  const val = e.target.value
                  if (val.includes('@')) {
                    setEmail(val)
                    setPhone('')
                  } else {
                    setPhone(val)
                    setEmail('')
                  }
                }}
                disabled={loading}
                className="form-input"
              />
              <small className="form-hint">Enter your phone number or email address</small>
            </div>

            {dashboardType === 'patient' && (
              <div className="form-group">
                <label htmlFor="name">Your Name (optional)</label>
                <input
                  id="name"
                  type="text"
                  placeholder="Full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={loading}
                  className="form-input"
                />
              </div>
            )}

            {dashboardType !== 'patient' && (
              <div className="form-group">
                <label htmlFor="password">Password (optional)</label>
                <input
                  id="password"
                  type="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                  className="form-input"
                />
              </div>
            )}

            {dashboardType === 'clinic' && (
              <div className="form-group">
                <label htmlFor="userType">User type</label>
                <select id="userType" value={userType} onChange={(e) => setUserType(e.target.value)} className="form-input" disabled={loading}>
                  <option value="admin">Clinic Admin</option>
                  <option value="staff">Staff / Reception</option>
                  <option value="doctor">Doctor</option>
                  <option value="pharmacist">Pharmacist</option>
                  <option value="labtech">Lab Technician</option>
                </select>
                <small className="form-hint">Select the role you are signing in as</small>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className={`btn btn-login btn-login-${getDashboardColor()}`}
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          {/* Footer */}
          <div className="login-footer">
            <p>
              New user?{' '}
              <Link to="/register" className="signup-link">
                Sign up here
              </Link>
            </p>
          </div>
        </div>

        {/* Info Panel */}
        <div className="login-info-panel">
          <div className="info-content">
            <h2>About {getDashboardTitle()}</h2>
            {dashboardType === 'clinic' && (
              <div className="info-list">
                <div className="info-item">
                  <span className="info-icon">✓</span>
                  <span>Manage clinic operations and staff</span>
                </div>
                <div className="info-item">
                  <span className="info-icon">✓</span>
                  <span>View patient records and appointments</span>
                </div>
                <div className="info-item">
                  <span className="info-icon">✓</span>
                  <span>Track drug inventory with QR verification</span>
                </div>
                <div className="info-item">
                  <span className="info-icon">✓</span>
                  <span>Access real-time analytics and reports</span>
                </div>
              </div>
            )}
            {dashboardType === 'ministry' && (
              <div className="info-list">
                <div className="info-item">
                  <span className="info-icon">✓</span>
                  <span>Monitor national health metrics</span>
                </div>
                <div className="info-item">
                  <span className="info-icon">✓</span>
                  <span>Analyze clinic network performance</span>
                </div>
                <div className="info-item">
                  <span className="info-icon">✓</span>
                  <span>Track telemedicine usage and trends</span>
                </div>
                <div className="info-item">
                  <span className="info-icon">✓</span>
                  <span>Generate compliance and health reports</span>
                </div>
              </div>
            )}
            {dashboardType === 'patient' && (
              <div className="info-list">
                <div className="info-item">
                  <span className="info-icon">✓</span>
                  <span>View your medical records</span>
                </div>
                <div className="info-item">
                  <span className="info-icon">✓</span>
                  <span>Book and manage appointments</span>
                </div>
                <div className="info-item">
                  <span className="info-icon">✓</span>
                  <span>Connect with healthcare providers</span>
                </div>
                <div className="info-item">
                  <span className="info-icon">✓</span>
                  <span>Receive SMS appointment reminders</span>
                </div>
              </div>
            )}
            <p className="info-footer">
              🔒 Your data is encrypted and securely stored in compliance with healthcare privacy standards.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
