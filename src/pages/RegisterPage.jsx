import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import '../styles/Register.css'
import { useAuth } from '../context/useAuth'

export default function RegisterPage() {
  const [step, setStep] = useState('userType')
  const [userType, setUserType] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
    clinicName: '',
    clinicLocation: '',
    role: ''
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const { login } = useAuth()

  const API_URL = 'http://localhost:4000'

  const handleUserTypeSelect = (type) => {
    setUserType(type)
    setFormData({ ...formData, role: type === 'staff' ? 'clinician' : type })
    setStep('form')
    setError('')
  }

  const handleFormChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleRegister = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    // Validation
    if (!formData.name) {
      setError('Name is required')
      return
    }

    if (!formData.email && !formData.phone) {
      setError('Email or phone number is required')
      return
    }

    if (userType === 'clinic' && !formData.clinicName) {
      setError('Clinic name is required')
      return
    }

    if (userType === 'staff' && !formData.role) {
      setError('Role is required')
      return
    }

    setLoading(true)

    try {
      const payload = {
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        password: formData.password,
        userType,
        role: formData.role,
        clinicName: formData.clinicName,
        clinicLocation: formData.clinicLocation
      }

      const res = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Registration failed')
      }

      // Auto-login if token provided
      if (data.token && data.user) {
        login(data.user, data.token)
        setSuccess('Registration successful! Redirecting...')
        setTimeout(() => {
          // Use user.userType from backend response for accurate dashboard routing
          const actualUserType = data.user.userType
          if (actualUserType === 'clinic') {
            navigate('/clinic-dashboard')
          } else if (actualUserType === 'ministry') {
            navigate('/ministry')
          } else {
            navigate('/patient')
          }
        }, 1000)
      } else {
        // Redirect to login if no auto-login
        setSuccess('Registration successful! Redirecting to login...')
        setTimeout(() => {
          const actualUserType = data.user?.userType || userType
          navigate(actualUserType === 'clinic' ? '/login/clinic' : actualUserType === 'ministry' ? '/login/ministry' : '/login/patient')
        }, 1500)
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const getUserTypeIcon = () => {
    if (userType === 'clinic') return '🏥'
    if (userType === 'patient') return '👤'
    if (userType === 'staff') return '👨‍⚕️'
    if (userType === 'ministry') return '🏛️'
    return '📋'
  }

  return (
    <div className="register-container">
      <div className="register-bg-decoration"></div>

      <div className="register-content">
        {/* Register Card */}
        <div className="register-card">
          {/* Header */}
          <div className="register-header">
            <h1 className="register-title">Join Digital Health Platform</h1>
            <p className="register-subtitle">Secure Healthcare for Sierra Leone</p>
          </div>

          {/* Alerts */}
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

          {/* Step 1: User Type Selection */}
          {step === 'userType' && (
            <div className="user-type-selection">
              <h2 className="selection-title">What's your role?</h2>
              <div className="user-types-grid">
                <button
                  type="button"
                  className="user-type-card clinic-card"
                  onClick={() => handleUserTypeSelect('clinic')}
                >
                  <div className="type-icon">🏥</div>
                  <h3>Clinic / Hospital</h3>
                  <p>Register your healthcare facility</p>
                </button>
                <button
                  type="button"
                  className="user-type-card patient-card"
                  onClick={() => handleUserTypeSelect('patient')}
                >
                  <div className="type-icon">👤</div>
                  <h3>Patient</h3>
                  <p>Create your personal account</p>
                </button>
                <button
                  type="button"
                  className="user-type-card staff-card"
                  onClick={() => handleUserTypeSelect('staff')}
                >
                  <div className="type-icon">👨‍⚕️</div>
                  <h3>Healthcare Staff</h3>
                  <p>Register as clinician, nurse, or pharmacist</p>
                </button>
                <a
                  href="/register/doctor"
                  className="user-type-card doctor-card"
                >
                  <div className="type-icon">🩺</div>
                  <h3>Doctor</h3>
                  <p>Register as a doctor</p>
                </a>
                <button
                  type="button"
                  className="user-type-card ministry-card"
                  onClick={() => handleUserTypeSelect('ministry')}
                >
                  <div className="type-icon">🏛️</div>
                  <h3>Ministry</h3>
                  <p>Register as ministry staff</p>
                </button>
              </div>
            </div>
          )}
          {step === 'form' && (
            <form className="register-form" onSubmit={handleRegister}>
              <div className="form-section-header">
                <button
                  type="button"
                  onClick={() => {
                    setStep('userType')
                    setError('')
                  }}
                  className="back-btn"
                >
                  ← Back
                </button>
                <h3 className="form-section-title">
                  <span className="section-icon">{getUserTypeIcon()}</span>
                  {userType === 'clinic' && 'Register Clinic'}
                  {userType === 'patient' && 'Register as Patient'}
                  {userType === 'staff' && 'Register as Staff'}
                  {userType === 'ministry' && 'Register Organization'}
                </h3>
              </div>

              {/* Name */}
              <div className="form-group">
                <label htmlFor="name">Full Name / Contact Person *</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleFormChange}
                  disabled={loading}
                  className="form-input"
                />
              </div>

              {/* Phone */}
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  placeholder="+232XXXXXXXXX"
                  value={formData.phone}
                  onChange={handleFormChange}
                  disabled={loading}
                  className="form-input"
                />
              </div>

              {/* Email */}
              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={handleFormChange}
                  disabled={loading}
                  className="form-input"
                />
              </div>

              {/* Password */}
              <div className="form-group">
                <label htmlFor="password">Password (optional)</label>
                <input
                  id="password"
                  type="password"
                  name="password"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleFormChange}
                  disabled={loading}
                  className="form-input"
                />
              </div>

              {/* Clinic Name (for clinics) */}
              {userType === 'clinic' && (
                <div className="form-group">
                  <label htmlFor="clinicName">Clinic / Hospital Name *</label>
                  <input
                    id="clinicName"
                    type="text"
                    name="clinicName"
                    placeholder="e.g., Hope Clinic Freetown"
                    value={formData.clinicName}
                    onChange={handleFormChange}
                    disabled={loading}
                    className="form-input"
                  />
                </div>
              )}

              {/* Clinic Location (for clinics) */}
              {userType === 'clinic' && (
                <div className="form-group">
                  <label htmlFor="clinicLocation">Location / Address</label>
                  <input
                    id="clinicLocation"
                    type="text"
                    name="clinicLocation"
                    placeholder="Freetown, Leone"
                    value={formData.clinicLocation}
                    onChange={handleFormChange}
                    disabled={loading}
                    className="form-input"
                  />
                </div>
              )}

              {/* Role (for staff) */}
              {userType === 'staff' && (
                <div className="form-group">
                  <label htmlFor="role">Role *</label>
                  <select
                    id="role"
                    name="role"
                    value={formData.role}
                    onChange={handleFormChange}
                    disabled={loading}
                    className="form-input"
                  >
                    <option value="">Select a role</option>
                    <option value="clinician">Doctor / Clinician</option>
                    <option value="nurse">Nurse</option>
                    <option value="pharmacist">Pharmacist</option>
                  </select>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="btn btn-register"
              >
                {loading ? 'Registering...' : 'Create Account'}
              </button>
            </form>
          )}

          {/* Footer */}
          <div className="register-footer">
            <p>
              Already have an account?{' '}
              <Link to="/login" className="login-link">
                Sign in here
              </Link>
            </p>
          </div>
        </div>

        {/* Info Panel */}
        <div className="register-info-panel">
          <div className="info-content">
            <h2>Why Join DHP?</h2>
            <div className="info-list">
              <div className="info-item">
                <span className="info-icon">🔒</span>
                <span>Secure patient data management</span>
              </div>
              <div className="info-item">
                <span className="info-icon">📅</span>
                <span>Easy appointment scheduling</span>
              </div>
              <div className="info-item">
                <span className="info-icon">📹</span>
                <span>Telemedicine capabilities</span>
              </div>
              <div className="info-item">
                <span className="info-icon">✓</span>
                <span>Drug verification via QR</span>
              </div>
              <div className="info-item">
                <span className="info-icon">📊</span>
                <span>Real-time analytics</span>
              </div>
              <div className="info-item">
                <span className="info-icon">📱</span>
                <span>SMS reminders & notifications</span>
              </div>
            </div>
            <p className="info-footer">
              🔒 Your data is encrypted and compliant with healthcare privacy standards.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
