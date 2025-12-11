import React from 'react'
import { Link } from 'react-router-dom'
import '../styles/LoginSelection.css'

export default function LoginSelectionPage() {
  return (
    <div className="login-selection-container">
      <div className="login-selection-content">
        <h1>Select Your Role</h1>
        <p>Choose your role to access your dashboard</p>

        <div className="login-options-grid">
          {/* Patient Login */}
          <Link to="/login/patient" className="login-option-card">
            <div className="login-icon">👤</div>
            <h3>Patient</h3>
            <p>Access your medical records, appointments, and health metrics</p>
            <span className="cta-text">Login as Patient →</span>
          </Link>

          {/* Clinic Admin Login */}
          <Link to="/login/clinic" className="login-option-card">
            <div className="login-icon">🏥</div>
            <h3>Clinic Admin</h3>
            <p>Manage clinics, staff, patients, and appointments</p>
            <span className="cta-text">Login as Clinic Admin →</span>
          </Link>

          {/* Ministry Login */}
          <Link to="/login/ministry" className="login-option-card">
            <div className="login-icon">📊</div>
            <h3>Ministry</h3>
            <p>View national health analytics and disease trends</p>
            <span className="cta-text">Login as Ministry →</span>
          </Link>

          {/* Doctor Login */}
          <Link to="/login/doctor" className="login-option-card">
            <div className="login-icon">👨‍⚕️</div>
            <h3>Doctor</h3>
            <p>Manage patient consultations and prescriptions</p>
            <span className="cta-text">Login as Doctor →</span>
          </Link>
        </div>

        <div className="login-selection-footer">
          <p>
            Don't have an account?{' '}
            <Link to="/register" className="register-link">
              Sign up here
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
