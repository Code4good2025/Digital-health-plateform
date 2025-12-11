import React from 'react'
import DashboardLayout from '../components/DashboardLayout'
import ClinicsMap from '../components/ClinicsMap'
import PatientTrendsChart from '../components/PatientTrendsChart'
import AppointmentMetrics from '../components/AppointmentMetrics'
import DrugAnalytics from '../components/DrugAnalytics'
import TelemedicineStats from '../components/TelemedicineStats'
import Reports from '../components/Reports'
import Alerts from '../components/Alerts'
import '../styles/Dashboard.css'

export default function MinistryDashboard() {
  const mockData = {
    system: { name: 'Digital Health Platform - Sierra Leone', org: 'Ministry of Health' },
    stats: {
      totalClinics: 42,
      totalPatients: 8750,
      telemedicineSessions: 342,
      drugsVerified: 1205
    }
  }

  return (
    <DashboardLayout title={mockData.system.name} activeTab="overview" userRole="ministry">
      <div className="dashboard-content">
        <h1>National Health Analytics Dashboard</h1>

        <div className="kpi-grid">
          <div className="kpi-card">
            <div className="kpi-label">Total Clinics</div>
            <div className="kpi-value">{mockData.stats.totalClinics}</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Total Patients</div>
            <div className="kpi-value">{mockData.stats.totalPatients}</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Telemedicine Sessions</div>
            <div className="kpi-value">{mockData.stats.telemedicineSessions}</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Drugs Verified</div>
            <div className="kpi-value">{mockData.stats.drugsVerified}</div>
          </div>
        </div>

        <div className="dashboard-grid">
          <ClinicsMap />
          <PatientTrendsChart />
        </div>

        <div className="dashboard-grid">
          <AppointmentMetrics />
          <DrugAnalytics />
        </div>

        <TelemedicineStats />
        <Reports />
        <Alerts />
      </div>
    </DashboardLayout>
  )
}
