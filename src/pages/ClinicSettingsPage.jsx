import React, { useState } from 'react'
import ClinicSidebar from '../components/ClinicSidebar'
import '../styles/Dashboard.css'
import '../styles/ClinicDashboard.css'

export default function ClinicSettingsPage() {
  const [settings, setSettings] = useState({
    clinicName: 'City Medical Clinic',
    phone: '+234 123 456 7890',
    email: 'admin@cityclinic.com',
    address: '123 Health Street, Lagos',
    workingHoursStart: '08:00',
    workingHoursEnd: '17:00',
    smsProvider: 'Twilio',
    enableTelemedicine: true,
  })

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setSettings(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSave = () => {
    console.log('Settings saved:', settings)
    alert('Settings saved successfully')
  }

  return (
    <div className="clinic-dashboard-layout">
      <ClinicSidebar />
      <div className="clinic-main-content">
        <div className="clinic-header">
          <h1>⚙️ Settings</h1>
          <p className="clinic-header-subtitle">Clinic profile, working hours, SMS configuration</p>
        </div>
        
        <div className="clinic-section">
          <h2>Clinic Profile</h2>
          <div className="clinic-form-grid">
            <div className="clinic-form-group">
              <label>Clinic Name</label>
              <input
                type="text"
                name="clinicName"
                value={settings.clinicName}
                onChange={handleChange}
                className="clinic-input"
              />
            </div>
            <div className="clinic-form-group">
              <label>Phone Number</label>
              <input
                type="text"
                name="phone"
                value={settings.phone}
                onChange={handleChange}
                className="clinic-input"
              />
            </div>
            <div className="clinic-form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={settings.email}
                onChange={handleChange}
                className="clinic-input"
              />
            </div>
            <div className="clinic-form-group">
              <label>Address</label>
              <input
                type="text"
                name="address"
                value={settings.address}
                onChange={handleChange}
                className="clinic-input"
              />
            </div>
          </div>
        </div>

        <div className="clinic-section">
          <h2>Operating Hours</h2>
          <div className="clinic-form-grid">
            <div className="clinic-form-group">
              <label>Start Time</label>
              <input
                type="time"
                name="workingHoursStart"
                value={settings.workingHoursStart}
                onChange={handleChange}
                className="clinic-input"
              />
            </div>
            <div className="clinic-form-group">
              <label>End Time</label>
              <input
                type="time"
                name="workingHoursEnd"
                value={settings.workingHoursEnd}
                onChange={handleChange}
                className="clinic-input"
              />
            </div>
          </div>
        </div>

        <div className="clinic-section">
          <h2>Features</h2>
          <div className="clinic-form-group">
            <label style={{display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer'}}>
              <input
                type="checkbox"
                name="enableTelemedicine"
                checked={settings.enableTelemedicine}
                onChange={handleChange}
                style={{width: '18px', height: '18px', cursor: 'pointer'}}
              />
              Enable Telemedicine
            </label>
          </div>
        </div>

        <div className="clinic-section" style={{marginTop: '30px'}}>
          <button onClick={handleSave} className="clinic-btn clinic-btn-primary">
            💾 Save Settings
          </button>
        </div>
      </div>
    </div>
  )
}
