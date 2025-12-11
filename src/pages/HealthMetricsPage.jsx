import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/useAuth'
import DashboardLayout from '../components/DashboardLayout'
import PatientTrendsChart from '../components/PatientTrendsChart'
import { useLanguage } from '../context/useLanguage'
import '../styles/Dashboard.css'

export default function HealthMetricsPage() {
  const { user, token } = useAuth()
  const [metrics, setMetrics] = useState({
    weight: { value: 70, unit: 'kg', history: [] },
    bloodPressure: { value: '120/80', unit: 'mmHg', history: [] },
    glucose: { value: 95, unit: 'mg/dL', history: [] },
    pulse: { value: 72, unit: 'bpm', history: [] },
    temperature: { value: 36.6, unit: '°C', history: [] }
  })
  const language = useLanguage()
  const t = language?.t || (k => k)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user?.id || !token) return
    loadHealthMetrics()
  }, [token, user?.id]) // eslint-disable-line react-hooks/exhaustive-deps

  const loadHealthMetrics = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/health-metrics', {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      if (response.ok) {
        const data = await response.json()
        // backend returns { ok: true, metrics }
        setMetrics(data.metrics || data)
      }
    } catch (err) {
      console.error('Error loading health metrics:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <DashboardLayout activeTab="health" userRole={user?.role || 'patient'}>
      <div className="dashboard-content">
          <div className="page-header">
            <h1>{t('metrics_title')}</h1>
            <div>
              <button className="btn btn-primary">{t('download_report')}</button>
            </div>
          </div>
          {loading ? (
            <p>Loading health metrics...</p>
          ) : (
            <>
                  <div className="metrics-grid">
                    {[
                      { key: 'bloodPressure', label: t('blood_pressure') || 'Blood Pressure', use: 'Hypertension tracking' },
                      { key: 'glucose', label: t('blood_sugar') || 'Blood Sugar', use: 'Diabetic tracking' },
                      { key: 'weight', label: t('weight') || 'Weight', use: 'Pregnancy & fitness' },
                      { key: 'temperature', label: t('temperature') || 'Temperature', use: 'Fever detection' },
                      { key: 'pulse', label: t('heart_rate') || 'Heart Rate', use: 'Risk monitoring' }
                    ].map(m => {
                      const val = metrics[m.key]
                      return (
                        <div key={m.key} className="metric-card">
                          <div style={{fontWeight:700}}>{m.label}</div>
                          <div style={{fontSize:20}}>{val?.value ?? '—'} {val?.unit ?? ''}</div>
                          <div style={{marginTop:8, color:'#555', fontSize:13}}>{m.use}</div>
                        </div>
                      )
                    })}
                  </div>
              <div className="metrics-chart">
                <PatientTrendsChart />
              </div>
            </>
          )}
      </div>
    </DashboardLayout>
  )
}
