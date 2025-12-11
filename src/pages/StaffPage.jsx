import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/useAuth'
import DashboardLayout from '../components/DashboardLayout'
import StaffTable from '../components/StaffTable'
import '../styles/Dashboard.css'

export default function StaffPage() {
  const { user, token } = useAuth()
  const [staff, setStaff] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadStaff()
  }, [token]) // eslint-disable-line react-hooks/exhaustive-deps

  const loadStaff = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/staff', {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      if (response.ok) {
        const data = await response.json()
        setStaff(data)
      }
    } catch (err) {
      console.error('Error loading staff:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <DashboardLayout activeTab="staff" userRole={user?.role || 'clinic'}>
      <main className="main-content">
        <h1>Staff Management</h1>
        {loading ? (
          <p>Loading staff...</p>
        ) : (
          <StaffTable staff={staff} />
        )}
      </main>
    </DashboardLayout>
  )
}
