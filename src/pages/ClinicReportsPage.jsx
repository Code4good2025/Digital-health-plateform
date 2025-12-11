import React from 'react'
import ClinicSidebar from '../components/ClinicSidebar'
import '../styles/Dashboard.css'
import '../styles/ClinicDashboard.css'

export default function ClinicReportsPage() {
  return (
    <div className="clinic-dashboard-layout">
      <ClinicSidebar />
      <div className="clinic-main-content">
        <div className="clinic-header">
          <h1>📋 Reports</h1>
          <p className="clinic-header-subtitle">Daily reports, patient analytics, performance metrics</p>
        </div>
        
        <div className="clinic-section">
          <h2>Today's Report Summary</h2>
          <div className="clinic-stats-grid">
            <div className="clinic-stat-card">
              <div className="stat-icon" style={{background: '#e0e7ff'}}>👥</div>
              <div className="stat-content">
                <div className="stat-value">127</div>
                <div className="stat-label">Patients Seen</div>
              </div>
            </div>
            <div className="clinic-stat-card">
              <div className="stat-icon" style={{background: '#fef08a'}}>📞</div>
              <div className="stat-content">
                <div className="stat-value">45</div>
                <div className="stat-label">Consultations</div>
              </div>
            </div>
            <div className="clinic-stat-card">
              <div className="stat-icon" style={{background: '#fecaca'}}>❌</div>
              <div className="stat-content">
                <div className="stat-value">8</div>
                <div className="stat-label">No-shows</div>
              </div>
            </div>
            <div className="clinic-stat-card">
              <div className="stat-icon" style={{background: '#d1fae5'}}>💊</div>
              <div className="stat-content">
                <div className="stat-value">156</div>
                <div className="stat-label">Prescriptions</div>
              </div>
            </div>
          </div>
        </div>

        <div className="clinic-section">
          <h2>Generate Report</h2>
          <div style={{display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '15px'}}>
            <button className="clinic-btn clinic-btn-primary">📅 Daily Report</button>
            <button className="clinic-btn clinic-btn-secondary">📊 Weekly Report</button>
            <button className="clinic-btn clinic-btn-secondary">📈 Monthly Report</button>
            <button className="clinic-btn clinic-btn-secondary">⬇️ Export PDF</button>
          </div>
        </div>
      </div>
    </div>
  )
}
