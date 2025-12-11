import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import '../styles/Sidebar.css'

export default function Sidebar({ role = 'admin', activeTab = 'overview', setActiveTab = () => {} }) {
  const [isOpen, setIsOpen] = useState(true)
  const navigate = useNavigate()

  const getMenuItems = (role) => {
    const patientItems = [
      { id: 'overview', label: 'Overview', icon: '📊', path: '/patient' },
      { id: 'appointments', label: 'Appointments', icon: '📅', path: '/patient/appointments' },
      { id: 'records', label: 'Medical Records', icon: '📄', path: '/patient/records' },
      { id: 'telemedicine', label: 'Telemedicine', icon: '💻', path: '/patient/telemedicine' },
      { id: 'health', label: 'Health Metrics', icon: '❤️', path: '/patient/health' },
      { id: 'settings', label: 'Settings', icon: '⚙️', path: '/patient/settings' }
    ]

    const clinicItems = [
      { id: 'overview', label: 'Overview', icon: '📊', path: '/clinic-dashboard' },
      { id: 'patients', label: 'Patients', icon: '👥', path: '/clinic-patients' },
      { id: 'appointments', label: 'Appointments', icon: '📅', path: '/clinic-appointments' },
      { id: 'staff', label: 'Staff', icon: '👔', path: '/clinic-staff' },
      { id: 'drugs', label: 'Drug Inventory', icon: '💊', path: '/clinic-drugs' },
      { id: 'telecon', label: 'Telemedicine', icon: '📹', path: '/clinic-telemedicine' },
      { id: 'reports', label: 'Reports', icon: '📈', path: '/clinic-reports' },
      { id: 'billing', label: 'Billing', icon: '💰', path: '/clinic-billing' }
    ]

    const ministryItems = [
      { id: 'overview', label: 'Overview', icon: '📊', path: '/ministry' },
      { id: 'clinics', label: 'Clinics', icon: '🏥', path: '/ministry/clinics' },
      { id: 'patients', label: 'Patients', icon: '👥', path: '/ministry' },
      { id: 'staff', label: 'Staff', icon: '👔', path: '/ministry' },
      { id: 'drugs', label: 'Drug Inventory', icon: '💊', path: '/ministry' },
      { id: 'reports', label: 'Reports', icon: '📈', path: '/ministry' },
      { id: 'analytics', label: 'Analytics', icon: '📈', path: '/ministry/analytics' },
      { id: 'alerts', label: 'Alerts', icon: '🚨', path: '/ministry' }
    ]

    switch (role) {
      case 'admin':
        return [
          { id: 'overview', label: 'Overview', icon: '📊', path: '/admin' },
          { id: 'clinics', label: 'Clinics', icon: '🏥', path: '/admin/clinics' },
          { id: 'users', label: 'Users', icon: '👥', path: '/admin/users' },
          { id: 'analytics', label: 'Analytics', icon: '📈', path: '/admin/analytics' },
          { id: 'settings', label: 'Settings', icon: '⚙️', path: '/admin/settings' }
        ]
      case 'doctor':
        return [
          { id: 'overview', label: 'Overview', icon: '📊', path: '/doctor-dashboard' },
          { id: 'appointments', label: 'Appointments', icon: '📅', path: '/doctor-dashboard/appointments' },
          { id: 'patients', label: 'Patients', icon: '👥', path: '/doctor-dashboard/patients' },
          { id: 'telemedicine', label: 'Telemedicine', icon: '📹', path: '/doctor-dashboard/telemedicine' },
          { id: 'settings', label: 'Settings', icon: '⚙️', path: '/doctor-dashboard/settings' }
        ]
      case 'patient':
        return patientItems
      case 'clinic':
        return clinicItems
      case 'ministry':
        return ministryItems
      default:
        return clinicItems
    }
  }

  const menuItems = getMenuItems(role)
  const location = useLocation()

  const handleMenuItemClick = (item) => {
    setActiveTab(item.id)
    if (item.path) {
      navigate(item.path)
    }
  }

  return (
    <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      <div className="sidebar-header">
        <h3 className="sidebar-title">DHP</h3>
        <button 
          className="sidebar-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle sidebar"
        >
          {isOpen ? '◄' : '►'}
        </button>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map(item => (
          <button
            key={item.id}
            onClick={() => handleMenuItemClick(item)}
            className={`nav-item ${activeTab === item.id || location.pathname === item.path ? 'active' : ''}`}
            title={item.label}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  )
}
