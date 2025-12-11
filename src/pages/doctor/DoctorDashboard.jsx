import React from 'react'
import Sidebar from '../../components/Sidebar'
import Header from '../../components/Header'

const stats = { todays: 12, queue: 3, newPatients: 4, pendingPrescriptions: 2 }

export default function DoctorDashboard(){
  return (
    <div className="flex h-screen">
      <Sidebar role="doctor" />
      <div className="flex-1">
        <Header title="Doctor Dashboard" userRole="doctor" />
        <main className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded shadow"><div className="text-sm text-gray-500">Today's Appointments</div><div className="text-2xl font-bold">{stats.todays}</div></div>
            <div className="bg-white p-4 rounded shadow"><div className="text-sm text-gray-500">Patient Queue</div><div className="text-2xl font-bold">{stats.queue}</div></div>
            <div className="bg-white p-4 rounded shadow"><div className="text-sm text-gray-500">New Patients</div><div className="text-2xl font-bold">{stats.newPatients}</div></div>
            <div className="bg-white p-4 rounded shadow"><div className="text-sm text-gray-500">Pending Prescriptions</div><div className="text-2xl font-bold">{stats.pendingPrescriptions}</div></div>
          </div>
        </main>
      </div>
    </div>
  )
}
