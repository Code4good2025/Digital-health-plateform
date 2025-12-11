import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/useAuth'
import DashboardLayout from '../components/DashboardLayout'
import '../styles/Dashboard.css'

export default function PatientsPage() {
  const { user, token } = useAuth()
  const [patients, setPatients] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadPatients()
  }, [token]) // eslint-disable-line react-hooks/exhaustive-deps

  const loadPatients = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/patients', {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      if (response.ok) {
        const data = await response.json()
        setPatients(data)
      }
    } catch (err) {
      console.error('Error loading patients:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <DashboardLayout activeTab="patients" userRole={user?.role || 'clinic'}>
      <main className="main-content">
        <h1>Patients</h1>
        {loading ? (
          <p>Loading patients...</p>
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Date of Birth</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {patients.length > 0 ? (
                  patients.map(patient => (
                    <tr key={patient.id}>
                      <td>{patient.id}</td>
                      <td>{patient.name}</td>
                      <td>{patient.email}</td>
                      <td>{patient.phone}</td>
                      <td>{patient.dateOfBirth}</td>
                      <td><span className="status-badge">{patient.status}</span></td>
                      <td>
                        <button className="action-btn">View</button>
                        <button className="action-btn">Edit</button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr><td colSpan="7">No patients found</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </DashboardLayout>
  )
}
