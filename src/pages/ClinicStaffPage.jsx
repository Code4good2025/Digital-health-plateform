import React from 'react'
import ClinicSidebar from '../components/ClinicSidebar'
import '../styles/Dashboard.css'
import '../styles/ClinicDashboard.css'

export default function ClinicStaffPage() {
  const staffMembers = [
    { id: 1, name: 'Dr. Smith', role: 'Doctor', status: 'available', shift: '08:00 AM - 04:00 PM' },
    { id: 2, name: 'Nurse Sarah', role: 'Nurse', status: 'available', shift: '08:00 AM - 04:00 PM' },
    { id: 3, name: 'John Pharmacist', role: 'Pharmacist', status: 'on-break', shift: '09:00 AM - 05:00 PM' },
    { id: 4, name: 'Lab Tech Maria', role: 'Lab Technician', status: 'available', shift: '08:00 AM - 04:00 PM' },
  ]

  return (
    <div className="clinic-dashboard-layout">
      <ClinicSidebar />
      <div className="clinic-main-content">
        <div className="clinic-header">
          <h1>👨‍⚕️ Staff Management</h1>
          <p className="clinic-header-subtitle">Doctor/nurse schedules, roles, permissions, performance</p>
        </div>
        
        <div className="clinic-section">
          <h2>Staff Overview</h2>
          <div className="clinic-stats-grid">
            <div className="clinic-stat-card">
              <div className="stat-icon" style={{background: '#e0e7ff'}}>👥</div>
              <div className="stat-content">
                <div className="stat-value">4</div>
                <div className="stat-label">On Duty</div>
              </div>
            </div>
            <div className="clinic-stat-card">
              <div className="stat-icon" style={{background: '#d1fae5'}}>✅</div>
              <div className="stat-content">
                <div className="stat-value">3</div>
                <div className="stat-label">Available</div>
              </div>
            </div>
            <div className="clinic-stat-card">
              <div className="stat-icon" style={{background: '#fef08a'}}>⏳</div>
              <div className="stat-content">
                <div className="stat-value">1</div>
                <div className="stat-label">On Break</div>
              </div>
            </div>
          </div>
        </div>

        <div className="clinic-section">
          <h2>Staff Directory</h2>
          <table className="clinic-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Role</th>
                <th>Status</th>
                <th>Shift</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {staffMembers.map(staff => (
                <tr key={staff.id}>
                  <td>{staff.name}</td>
                  <td>{staff.role}</td>
                  <td><span className={`status-badge status-${staff.status}`}>{staff.status}</span></td>
                  <td>{staff.shift}</td>
                  <td>
                    <button className="clinic-btn-sm clinic-btn-primary">View</button>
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
