import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/useAuth'
import DashboardLayout from '../components/DashboardLayout'
import ClinicsMap from '../components/ClinicsMap'
import '../styles/Dashboard.css'

export default function ClinicsPage() {
  const { user, token } = useAuth()
  const [clinics, setClinics] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadClinics()
  }, [token]) // eslint-disable-line react-hooks/exhaustive-deps

  const loadClinics = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/clinics', {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      if (response.ok) {
        const data = await response.json()
        setClinics(data)
      }
    } catch (err) {
      console.error('Error loading clinics:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <DashboardLayout activeTab="clinics" userRole={user?.role || 'ministry'}>
      <main className="main-content">
        <h1>Clinics Network</h1>
        {loading ? (
          <p>Loading clinics...</p>
        ) : (
          <>
            <ClinicsMap clinics={clinics} />
            <div className="clinics-list">
              <h2>All Clinics</h2>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Location</th>
                    <th>Contact</th>
                    <th>Staff Count</th>
                    <th>Patients</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {clinics.length > 0 ? (
                    clinics.map(clinic => (
                      <tr key={clinic.id}>
                        <td>{clinic.name}</td>
                        <td>{clinic.location}</td>
                        <td>{clinic.contact}</td>
                        <td>{clinic.staffCount}</td>
                        <td>{clinic.patientCount}</td>
                        <td><span className="status-badge">{clinic.status}</span></td>
                        <td>
                          <button className="action-btn">View</button>
                          <button className="action-btn">Manage</button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr><td colSpan="7">No clinics found</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}
      </main>
    </DashboardLayout>
  )
}
