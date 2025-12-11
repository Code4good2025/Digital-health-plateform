import React, { useState, useEffect } from 'react'
import ClinicSidebar from '../components/ClinicSidebar'
import '../styles/Dashboard.css'
import '../styles/ClinicDashboard.css'

export default function ClinicPatientsPage() {
  const [patients, setPatients] = useState([])
  const [loading, setLoading] = useState(true)
  const [showRegisterForm, setShowRegisterForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: 'male'
  })

  useEffect(() => {
    // Simulate loading patients
    setTimeout(() => {
      setPatients([
        { id: 1, name: 'John Doe', email: 'john@example.com', phone: '+232 (76) 123456', dateOfBirth: '1990-05-15', gender: 'Male', status: 'Active' },
        { id: 2, name: 'Jane Mwangi', email: 'jane@example.com', phone: '+232 (78) 234567', dateOfBirth: '1985-08-22', gender: 'Female', status: 'Active' },
        { id: 3, name: 'Amara Sesay', email: 'amara@example.com', phone: '+232 (75) 345678', dateOfBirth: '1992-12-10', gender: 'Female', status: 'Inactive' },
        { id: 4, name: 'Mohamed Bangura', email: 'mohamed@example.com', phone: '+232 (79) 456789', dateOfBirth: '1988-03-25', gender: 'Male', status: 'Active' },
        { id: 5, name: 'Fatima Koroma', email: 'fatima@example.com', phone: '+232 (77) 567890', dateOfBirth: '1995-07-18', gender: 'Female', status: 'Active' }
      ])
      setLoading(false)
    }, 500)
  }, [])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleRegisterPatient = (e) => {
    e.preventDefault()
    // In a real app, this would send to the backend
    const newPatient = {
      id: patients.length + 1,
      ...formData,
      status: 'Active'
    }
    setPatients([...patients, newPatient])
    setFormData({ name: '', email: '', phone: '', dateOfBirth: '', gender: 'male' })
    setShowRegisterForm(false)
  }

  return (
    <div className="clinic-dashboard-layout">
      <ClinicSidebar />
      
      <div className="clinic-main-content">
        {/* Header */}
        <div className="clinic-header">
          <div>
            <h1>👥 Patients Management</h1>
            <p className="clinic-header-subtitle">Manage and track patient records</p>
          </div>
          <div className="clinic-header-actions">
            <button className="btn btn-primary" onClick={() => setShowRegisterForm(!showRegisterForm)}>
              ➕ Register New Patient
            </button>
          </div>
        </div>

        {/* Registration Form */}
        {showRegisterForm && (
          <div className="clinic-section">
            <h2>📝 Register New Patient</h2>
            <form onSubmit={handleRegisterPatient} className="patient-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input 
                    id="name"
                    type="text" 
                    name="name" 
                    value={formData.name}
                    onChange={handleInputChange}
                    className="form-control"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input 
                    id="email"
                    type="email" 
                    name="email" 
                    value={formData.email}
                    onChange={handleInputChange}
                    className="form-control"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input 
                    id="phone"
                    type="tel" 
                    name="phone" 
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="form-control"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="dob">Date of Birth *</label>
                  <input 
                    id="dob"
                    type="date" 
                    name="dateOfBirth" 
                    value={formData.dateOfBirth}
                    onChange={handleInputChange}
                    className="form-control"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="gender">Gender *</label>
                  <select 
                    id="gender"
                    name="gender" 
                    value={formData.gender}
                    onChange={handleInputChange}
                    className="form-control"
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary">Register Patient</button>
                <button type="button" className="btn btn-secondary" onClick={() => setShowRegisterForm(false)}>Cancel</button>
              </div>
            </form>
          </div>
        )}

        {/* Patients Table */}
        <div className="clinic-section">
          <div className="section-header">
            <h2>📋 Patient Records ({patients.length})</h2>
          </div>

          {loading ? (
            <p>Loading patients...</p>
          ) : (
            <div className="appointments-table-container">
              <table className="appointments-table">
                <thead>
                  <tr>
                    <th>Patient Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Date of Birth</th>
                    <th>Gender</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {patients.length > 0 ? (
                    patients.map(patient => (
                      <tr key={patient.id}>
                        <td className="patient-name">
                          <div className="patient-avatar">{patient.name.charAt(0)}</div>
                          {patient.name}
                        </td>
                        <td>{patient.email}</td>
                        <td>{patient.phone}</td>
                        <td>{patient.dateOfBirth}</td>
                        <td>{patient.gender}</td>
                        <td>
                          <span className="status-badge" style={{
                            background: patient.status === 'Active' ? '#10b981' : '#6b7280',
                            color: 'white'
                          }}>
                            {patient.status}
                          </span>
                        </td>
                        <td>
                          <div className="action-buttons">
                            <button className="btn-icon" title="View Records">👁️</button>
                            <button className="btn-icon" title="Edit">✏️</button>
                            <button className="btn-icon" title="Medical History">📋</button>
                            <button className="btn-icon" title="Delete">🗑️</button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr><td colSpan="7" style={{textAlign: 'center'}}>No patients found</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
