import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/useAuth'
import DashboardLayout from '../components/DashboardLayout'
import DrugInventory from '../components/DrugInventory'
import '../styles/Dashboard.css'

export default function DrugInventoryPage() {
  const { user, token } = useAuth()
  const [drugs, setDrugs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDrugInventory()
  }, [token]) // eslint-disable-line react-hooks/exhaustive-deps

  const loadDrugInventory = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/drug-inventory', {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      if (response.ok) {
        const data = await response.json()
        setDrugs(data)
      }
    } catch (err) {
      console.error('Error loading drug inventory:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <DashboardLayout activeTab="drugs" userRole={user?.role || 'clinic'}>
      <main className="main-content">
        <h1>Drug Inventory</h1>
        {loading ? (
          <p>Loading drug inventory...</p>
        ) : (
          <DrugInventory drugs={drugs} />
        )}
      </main>
    </DashboardLayout>
  )
}
