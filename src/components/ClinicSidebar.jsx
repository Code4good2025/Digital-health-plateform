import React, { useState } from 'react'
import { useAuth } from '../context/useAuth'
import { useLanguage } from '../context/useLanguage'
import { useNavigate } from 'react-router-dom'

export default function ClinicSidebar() {
  const { user, logout } = useAuth()
  const { t } = useLanguage()
  const navigate = useNavigate()
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [activeItem, setActiveItem] = useState('dashboard')

  const userRole = user?.role || 'patient'

  // Role-based menu visibility
  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: '📊',
      path: '/clinic-dashboard',
      roles: ['doctor', 'nurse', 'admin', 'pharmacist', 'lab']
    },
    {
      id: 'patients',
      label: 'Patients',
      icon: '👥',
      path: '/clinic-patients',
      roles: ['doctor', 'nurse', 'admin', 'pharmacist', 'lab']
    },
    {
      id: 'appointments',
      label: 'Appointments',
      icon: '📅',
      path: '/clinic-appointments',
      roles: ['doctor', 'nurse', 'admin', 'pharmacist', 'lab']
    },
    {
      id: 'consultations',
      label: 'Consultations',
      icon: '🩺',
      path: '/clinic-consultations',
      roles: ['doctor', 'nurse', 'admin', 'pharmacist', 'lab']
    },
    {
      id: 'telemedicine',
      label: 'Telemedicine',
      icon: '📹',
      path: '/clinic-telemedicine',
      roles: ['doctor', 'nurse', 'admin', 'pharmacist', 'lab']
    },
    {
      id: 'pharmacy',
      label: 'Pharmacy',
      icon: '💊',
      path: '/clinic-pharmacy',
      roles: ['doctor', 'nurse', 'admin', 'pharmacist', 'lab']
    },
    {
      id: 'laboratory',
      label: 'Laboratory',
      icon: '🧪',
      path: '/clinic-laboratory',
      roles: ['doctor', 'nurse', 'admin', 'pharmacist', 'lab']
    },
    {
      id: 'billing',
      label: 'Billing',
      icon: '💰',
      path: '/clinic-billing',
      roles: ['doctor', 'nurse', 'admin', 'pharmacist', 'lab']
    },
    {
      id: 'reports',
      label: 'Reports',
      icon: '📈',
      path: '/clinic-reports',
      roles: ['doctor', 'nurse', 'admin', 'pharmacist', 'lab']
    },
    {
      id: 'staff',
      label: 'Staff',
      icon: '👨‍⚕️',
      path: '/clinic-staff',
      roles: ['doctor', 'nurse', 'admin', 'pharmacist', 'lab']
    },
    {
      id: 'security',
      label: 'Security Logs',
      icon: '🔐',
      path: '/clinic-security',
      roles: ['doctor', 'nurse', 'admin', 'pharmacist', 'lab']
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: '⚙️',
      path: '/clinic-settings',
      roles: ['doctor', 'nurse', 'admin', 'pharmacist', 'lab']
    }
  ]

  // Filter menu items based on user role
  const visibleMenuItems = menuItems.filter(item => item.roles.includes(userRole))

  const handleNavigation = (item) => {
    setActiveItem(item.id)
    navigate(item.path)
  }

  const handleLogout = () => {
    if (confirm(t('confirm_logout') || 'Are you sure you want to logout?')) {
      logout()
      navigate('/login')
    }
  }

  return (
    <div className={`clinic-sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      {/* Sidebar Header */}
      <div className="clinic-sidebar-header">
        <div className="clinic-logo">
          🏥
          {!isCollapsed && <span>DHP Clinic</span>}
        </div>
        <button 
          className="toggle-sidebar-btn"
          onClick={() => setIsCollapsed(!isCollapsed)}
          title={isCollapsed ? 'Expand' : 'Collapse'}
        >
          {isCollapsed ? '→' : '←'}
        </button>
      </div>

      {/* User Info */}
      {!isCollapsed && (
        <div className="clinic-sidebar-user">
          <div className="user-avatar">
            {user?.name?.charAt(0).toUpperCase() || 'U'}
          </div>
          <div className="user-info">
            <div className="user-name">{user?.name || 'User'}</div>
            <div className="user-role">{userRole.charAt(0).toUpperCase() + userRole.slice(1)}</div>
          </div>
        </div>
      )}

      {/* Menu Items */}
      <nav className="clinic-sidebar-menu">
        {visibleMenuItems.map(item => (
          <button
            key={item.id}
            className={`clinic-menu-item ${activeItem === item.id ? 'active' : ''}`}
            onClick={() => handleNavigation(item)}
            title={isCollapsed ? item.label : ''}
          >
            <span className="menu-icon">{item.icon}</span>
            {!isCollapsed && <span className="menu-label">{item.label}</span>}
            {isCollapsed && activeItem === item.id && <span className="active-indicator"></span>}
          </button>
        ))}
      </nav>

      {/* Sidebar Footer */}
      <div className="clinic-sidebar-footer">
        <button 
          className="clinic-menu-item logout-btn"
          onClick={handleLogout}
          title={isCollapsed ? 'Logout' : ''}
        >
          <span className="menu-icon">🚪</span>
          {!isCollapsed && <span className="menu-label">Logout</span>}
        </button>
      </div>
    </div>
  )
}
