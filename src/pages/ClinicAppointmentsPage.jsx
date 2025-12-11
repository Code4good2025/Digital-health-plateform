import React, { useState, useEffect } from 'react'
import ClinicSidebar from '../components/ClinicSidebar'
import '../styles/Dashboard.css'
import '../styles/ClinicDashboard.css'

export default function ClinicAppointmentsPage() {
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setTimeout(() => {
      setAppointments([
        { id: 1, patientName: 'John Doe', time: '09:00 AM', doctor: 'Dr. Smith', status: 'confirmed', type: 'General Checkup' },
        { id: 2, patientName: 'Jane Mwangi', time: '09:30 AM', doctor: 'Dr. Sarah', status: 'in-progress', type: 'Consultation' },
        { id: 3, patientName: 'Amara Sesay', time: '10:00 AM', doctor: 'Dr. Smith', status: 'pending', type: 'Follow-up' },
        { id: 4, patientName: 'Mohamed Bangura', time: '10:30 AM', doctor: 'Dr. Johnson', status: 'confirmed', type: 'Pregnancy Checkup' },
      ])
      setLoading(false)
    }, 500)
  }, [])

  return (
    <div className="clinic-dashboard-layout">
      <ClinicSidebar />
      <div className="clinic-main-content">
        <div className="clinic-header">
          <div>
            <h1>📅 Appointments Management</h1>
            <p className="clinic-header-subtitle">Manage clinic appointments and schedules</p>
          </div>
          <button className="btn btn-primary">+ Book Appointment</button>
        </div>

        <div className="clinic-section">
          <h2>Appointment Queue</h2>
          {loading ? <p>Loading...</p> : (
            <div className="appointments-table-container">
              <table className="appointments-table">
                <thead>
                  <tr>
                    <th>Patient Name</th>
                    <th>Time</th>
                    <th>Doctor</th>
                    <th>Type</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.map(apt => (
                    <tr key={apt.id}>
                      <td className="patient-name">
                        <div className="patient-avatar">{apt.patientName.charAt(0)}</div>
                        {apt.patientName}
                      </td>
                      <td>{apt.time}</td>
                      <td>{apt.doctor}</td>
                      <td>{apt.type}</td>
                      <td><span className="status-badge" style={{background: apt.status === 'confirmed' ? '#10b981' : apt.status === 'in-progress' ? '#f59e0b' : '#3b82f6'}}>{apt.status}</span></td>
                      <td><div className="action-buttons"><button className="btn-icon">👁️</button><button className="btn-icon">✏️</button></div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
