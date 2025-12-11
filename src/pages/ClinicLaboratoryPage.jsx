import React from 'react'
import ClinicSidebar from '../components/ClinicSidebar'
import '../styles/Dashboard.css'
import '../styles/ClinicDashboard.css'

export default function ClinicLaboratoryPage() {
  return (
    <div className="clinic-dashboard-layout">
      <ClinicSidebar />
      <div className="clinic-main-content">
        <div className="clinic-header">
          <h1>🧪 Laboratory</h1>
          <p className="clinic-header-subtitle">Upload lab results, assign tests, track pending results</p>
        </div>
        <div className="clinic-section">
          <h2>Pending Lab Tests</h2>
          <div className="clinic-stats-grid">
            <div className="clinic-stat-card">
              <div className="stat-icon" style={{background: '#e0e7ff'}}>🔬</div>
              <div className="stat-content">
                <div className="stat-value">12</div>
                <div className="stat-label">Pending Tests</div>
              </div>
            </div>
            <div className="clinic-stat-card">
              <div className="stat-icon" style={{background: '#d1fae5'}}>✅</div>
              <div className="stat-content">
                <div className="stat-value">45</div>
                <div className="stat-label">Completed Today</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
