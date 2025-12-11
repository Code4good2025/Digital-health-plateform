import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'

export default function Header({ title = 'Dashboard', userRole = 'user', onLogout }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    if (onLogout) {
      onLogout()
    } else {
      logout()
      navigate('/')
    }
  }

  return (
    <header className="dashboard-header">
      <div className="header-content">
        <h2 className="dashboard-title">{title}</h2>
        <p className="user-info">{userRole.charAt(0).toUpperCase() + userRole.slice(1)} Dashboard</p>
      </div>
      <div className="header-profile">
        <span className="user-name">{user?.name || 'User'}</span>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>
    </header>
  )
}
