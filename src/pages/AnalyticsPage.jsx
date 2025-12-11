import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/useAuth'
import DashboardLayout from '../components/DashboardLayout'
import '../styles/Dashboard.css'

export default function AnalyticsPage() {
  const { user, token } = useAuth()
  const [analytics, setAnalytics] = useState({
    totalPatients: 0,
    totalAppointments: 0,
    totalConsultations: 0,
    activeClinic: 0,
    monthlyTrend: [],
    topServices: []
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadAnalytics()
  }, [token]) // eslint-disable-line react-hooks/exhaustive-deps

  const loadAnalytics = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/analytics', {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      if (response.ok) {
        const data = await response.json()
        setAnalytics(data)
      }
    } catch (err) {
      console.error('Error loading analytics:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <DashboardLayout activeTab="analytics" userRole={user?.role || 'ministry'}>
      <main className="main-content">
        <h1>Analytics & Insights</h1>
        {loading ? (
          <p>Loading analytics...</p>
        ) : (
          <>
            <div className="analytics-grid">
              <div className="analytics-card">
                <h3>Total Patients</h3>
                <p className="metric-value">{analytics.totalPatients}</p>
              </div>
              <div className="analytics-card">
                <h3>Total Appointments</h3>
                <p className="metric-value">{analytics.totalAppointments}</p>
              </div>
              <div className="analytics-card">
                <h3>Total Consultations</h3>
                <p className="metric-value">{analytics.totalConsultations}</p>
              </div>
              <div className="analytics-card">
                <h3>Active Clinics</h3>
                <p className="metric-value">{analytics.activeClinic}</p>
              </div>
            </div>

            {analytics.topServices && analytics.topServices.length > 0 && (
              <div className="analytics-section">
                <h2>Top Services</h2>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Service</th>
                      <th>Count</th>
                      <th>Percentage</th>
                    </tr>
                  </thead>
                  <tbody>
                    {analytics.topServices.map((service, idx) => (
                      <tr key={idx}>
                        <td>{service.name}</td>
                        <td>{service.count}</td>
                        <td>{((service.count / analytics.totalAppointments) * 100).toFixed(1)}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </main>
    </DashboardLayout>
  )
}
