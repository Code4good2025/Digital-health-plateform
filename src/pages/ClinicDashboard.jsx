import React from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../components/DashboardLayout'

export default function ClinicDashboard() {
  const navigate = useNavigate()
  const kpis = [
    { label: 'Total Patients', value: '2,451', change: '+12.5%', icon: '👥', color: 'green' },
    { label: "Today's Appointments", value: '24', change: '+5.2%', icon: '📅', color: 'blue' },
    { label: 'Pending Consultations', value: '8', change: '+2.1%', icon: '💬', color: 'purple' },
    { label: 'Drug Inventory', value: '94%', change: '-3.2%', icon: '💊', color: 'amber' }
  ]

  const recentActivity = [
    { id: 1, type: 'appointment', patient: 'John Doe', action: 'Appointment Completed', time: '2 hours ago', status: 'completed' },
    { id: 2, type: 'patient', patient: 'Jane Mwangi', action: 'New Patient Registered', time: '4 hours ago', status: 'new' },
    { id: 3, type: 'lab', patient: 'Amara Sesay', action: 'Lab Results Ready', time: '6 hours ago', status: 'ready' }
  ]

  return (
    <DashboardLayout userRole="clinic" title="Clinic Dashboard">
      <div className="p-6 space-y-6">
        <div className="clinic-top-row">
          <div className="clinic-header">
            <div className="clinic-title">Name of the clinic and it description</div>
          </div>
          <div className="clinic-actions">
            <button className="btn btn-primary" onClick={() => navigate('/clinic-patients')}>View Patients</button>
            <button className="btn btn-secondary" onClick={() => navigate('/clinic-appointments')}>Appointments</button>
          </div>
        </div>

        <div className="clinic-kpi-grid">
          {kpis.map((kpi, idx) => (
            <div key={idx} className="clinic-kpi-tile" onClick={() => navigate(kpi.label.includes('Patient') ? '/clinic-patients' : '/clinic-appointments')}>
              <div className="clinic-kpi-text">{kpi.label}</div>
            </div>
          ))}
        </div>

        <div className="dashboard-grid">
          <div className="chart-card">
            <h3>Recent Activity</h3>
            <div className="space-y-4">
              {recentActivity.map((a) => (
                <div key={a.id} className="card-item">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-semibold">{a.patient}</div>
                      <div className="text-xs text-gray-600">{a.action}</div>
                    </div>
                    <div className="text-xs text-gray-500">{a.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="table-card">
            <h3>System Health</h3>
            <p className="text-sm">Bed occupancy, equipment status and staff availability summaries.</p>
          </div>
        </div>

        <footer className="dashboard-footer">Footer</footer>
      </div>
    </DashboardLayout>
  )
}

