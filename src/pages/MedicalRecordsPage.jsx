import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/useAuth'
import DashboardLayout from '../components/DashboardLayout'
import { useLanguage } from '../context/useLanguage'
import PatientRecordsTable from '../components/PatientRecordsTable'
import '../styles/Dashboard.css'

export default function MedicalRecordsPage() {
  const { user, token } = useAuth()
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)

  const language = useLanguage()
  const t = language?.t || (k => k)

  useEffect(() => {
    if (!user?.id || !token) return
    loadMedicalRecords()
  }, [token, user?.id]) // eslint-disable-line react-hooks/exhaustive-deps
  const loadMedicalRecords = async () => {
    try {
      setLoading(true)
      const url = `/api/patient-records/patient/${encodeURIComponent(user?.id || '')}`
      const response = await fetch(url, {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      if (response.ok) {
        const data = await response.json()
        // backend returns { ok: true, records: [] }
        setRecords(data.records || [])
      }
    } catch (err) {
      console.error('Error loading medical records:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <DashboardLayout activeTab="records" userRole={user?.role || 'patient'}>
      <div className="dashboard-content">
          <div className="page-header">
            <h1>{t('medical_records_title')}</h1>
            <button className="btn btn-primary btn-large">Download Report</button>
          </div>
          {loading ? (
            <p>{t('loading_records')}</p>
          ) : (
            <PatientRecordsTable records={records} />
          )}
      </div>
    </DashboardLayout>
  )
}
