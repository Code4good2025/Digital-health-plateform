import React from 'react'
import DashboardLayout from '../components/DashboardLayout'
import KpiCards from '../components/KpiCards'
import AppointmentChart from '../components/AppointmentChart'
import PatientRecordsTable from '../components/PatientRecordsTable'
import StaffTable from '../components/StaffTable'
import DrugInventory from '../components/DrugInventory'
import Alerts from '../components/Alerts'
import '../styles/Dashboard.css'

export default function ClinicAdminDashboard() {
  const mockData = {
    clinic: { name: 'Hope Clinic - Freetown', address: 'Downtown FT' },
    stats: {
      totalPatients: 1245,
      todayAppointments: 18,
      telemedicineSessions: 7,
      staffCount: 12
    }
  }

  return (
    <DashboardLayout title={mockData.clinic.name} activeTab="overview" userRole="clinic">
      <div className="dashboard-content">
        <h1>Clinic Operations Dashboard</h1>

        <KpiCards stats={mockData.stats} />

        <div className="dashboard-grid">
          <AppointmentChart />
          <DrugInventory />
        </div>

        <div className="dashboard-grid">
          <PatientRecordsTable />
          <StaffTable />
        </div>

        <Alerts />
      </div>
    </DashboardLayout>
  )
}
