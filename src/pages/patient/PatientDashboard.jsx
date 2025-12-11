import React from 'react'
import Sidebar from '../../components/Sidebar'
import Header from '../../components/Header'

export default function PatientDashboardPage(){
  const summary = { upcoming:2, prescriptions:1, lastRecord:'2025-11-20' }
  return (
    <div className="flex h-screen">
      <Sidebar role="patient" />
      <div className="flex-1">
        <Header title="Patient Dashboard" userRole="patient" />
        <main className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded shadow"><div className="text-sm text-gray-500">Upcoming Appointments</div><div className="text-2xl font-bold">{summary.upcoming}</div></div>
            <div className="bg-white p-4 rounded shadow"><div className="text-sm text-gray-500">Active Prescriptions</div><div className="text-2xl font-bold">{summary.prescriptions}</div></div>
            <div className="bg-white p-4 rounded shadow"><div className="text-sm text-gray-500">Last Record</div><div className="text-2xl font-bold">{summary.lastRecord}</div></div>
          </div>
        </main>
      </div>
    </div>
  )
}
