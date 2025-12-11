import React from 'react'
import ClinicSidebar from '../components/ClinicSidebar'
import '../styles/Dashboard.css'
import '../styles/ClinicDashboard.css'

export default function ClinicTelemedicinePage() {
  const consultations = [
    { id: 1, patientName: 'Alice Johnson', doctor: 'Dr. Okonkwo', status: 'ongoing', duration: '15 min', startTime: '10:30 AM' },
    { id: 2, patientName: 'Mark Kipchoge', doctor: 'Dr. Mwangi', status: 'queued', duration: 'pending', startTime: '11:00 AM' },
  ]

  return (
    <div className="clinic-dashboard-layout">
      <ClinicSidebar />
      <div className="clinic-main-content">
        <div className="clinic-header">
          <h1>📹 Telemedicine</h1>
          <p className="clinic-header-subtitle">Video consultations, incoming call queue, session history</p>
        </div>
        
        <div className="clinic-section">
          <h2>Active Consultations</h2>
          <div className="clinic-stats-grid">
            <div className="clinic-stat-card">
              <div className="stat-icon" style={{background: '#fce7f3'}}>📞</div>
              <div className="stat-content">
                <div className="stat-value">3</div>
                <div className="stat-label">Active Calls</div>
              </div>
            </div>
            <div className="clinic-stat-card">
              <div className="stat-icon" style={{background: '#e0e7ff'}}>⏳</div>
              <div className="stat-content">
                <div className="stat-value">8</div>
                <div className="stat-label">Queued Patients</div>
              </div>
            </div>
            <div className="clinic-stat-card">
              <div className="stat-icon" style={{background: '#d1fae5'}}>✅</div>
              <div className="stat-content">
                <div className="stat-value">24</div>
                <div className="stat-label">Completed Today</div>
              </div>
            </div>
          </div>
        </div>

        <div className="clinic-section">
          <h2>Consultation Queue</h2>
          <table className="clinic-table">
            <thead>
              <tr>
                <th>Patient Name</th>
                <th>Doctor</th>
                <th>Status</th>
                <th>Start Time</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {consultations.map(c => (
                <tr key={c.id}>
                  <td>{c.patientName}</td>
                  <td>{c.doctor}</td>
                  <td><span className={`status-badge status-${c.status}`}>{c.status}</span></td>
                  <td>{c.startTime}</td>
                  <td>
                    <button className="clinic-btn-sm clinic-btn-primary">
                      {c.status === 'ongoing' ? 'Resume' : 'Start'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
