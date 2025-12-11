import React from 'react'
import ClinicSidebar from '../components/ClinicSidebar'
import '../styles/Dashboard.css'
import '../styles/ClinicDashboard.css'

export default function ClinicSecurityPage() {
  const auditLogs = [
    { id: 1, user: 'Dr. Smith', action: 'Login', timestamp: '09:00 AM', ipAddress: '192.168.1.100' },
    { id: 2, user: 'Nurse Sarah', action: 'Patient Record Updated', timestamp: '09:15 AM', ipAddress: '192.168.1.101' },
    { id: 3, user: 'Admin John', action: 'User Created', timestamp: '10:30 AM', ipAddress: '192.168.1.50' },
  ]

  return (
    <div className="clinic-dashboard-layout">
      <ClinicSidebar />
      <div className="clinic-main-content">
        <div className="clinic-header">
          <h1>🔒 Security & Audit</h1>
          <p className="clinic-header-subtitle">Login history, data changes, system access logs</p>
        </div>
        
        <div className="clinic-section">
          <h2>Security Status</h2>
          <div className="clinic-stats-grid">
            <div className="clinic-stat-card">
              <div className="stat-icon" style={{background: '#d1fae5'}}>✅</div>
              <div className="stat-content">
                <div className="stat-value">100%</div>
                <div className="stat-label">System Secure</div>
              </div>
            </div>
            <div className="clinic-stat-card">
              <div className="stat-icon" style={{background: '#e0e7ff'}}>👤</div>
              <div className="stat-content">
                <div className="stat-value">4</div>
                <div className="stat-label">Active Users</div>
              </div>
            </div>
            <div className="clinic-stat-card">
              <div className="stat-icon" style={{background: '#fce7f3'}}>📝</div>
              <div className="stat-content">
                <div className="stat-value">127</div>
                <div className="stat-label">Audit Logs</div>
              </div>
            </div>
          </div>
        </div>

        <div className="clinic-section">
          <h2>Recent Activity</h2>
          <table className="clinic-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Action</th>
                <th>Timestamp</th>
                <th>IP Address</th>
              </tr>
            </thead>
            <tbody>
              {auditLogs.map(log => (
                <tr key={log.id}>
                  <td>{log.user}</td>
                  <td>{log.action}</td>
                  <td>{log.timestamp}</td>
                  <td>{log.ipAddress}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
