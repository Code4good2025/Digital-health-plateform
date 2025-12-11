import React from 'react'
import ClinicSidebar from '../components/ClinicSidebar'
import '../styles/Dashboard.css'
import '../styles/ClinicDashboard.css'

export default function ClinicConsultationsPage() {
  return (
    <div className="clinic-dashboard-layout">
      <ClinicSidebar />
      <div className="clinic-main-content">
        <div className="clinic-header">
          <h1>🩺 Consultations</h1>
          <p className="clinic-header-subtitle">Manage patient consultations, diagnoses, and prescriptions</p>
        </div>
        <div className="clinic-section">
          <h2>Current Consultations</h2>
          <div style={{padding: '40px', textAlign: 'center', color: '#94a3b8'}}>
            <p>No active consultations</p>
          </div>
        </div>
      </div>
    </div>
  )
}
