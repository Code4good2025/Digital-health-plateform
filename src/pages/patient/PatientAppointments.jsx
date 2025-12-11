import React, { useState } from 'react'
import Sidebar from '../../components/Sidebar'
import Header from '../../components/Header'

const dummy = [{id:'PT-A1', doctor:'Dr. Smith', date:'2025-12-10', status:'upcoming'}]

export default function PatientAppointments(){
  const [list,setList]=useState(dummy)
  return (
    <div className="flex h-screen">
      <Sidebar role="patient" />
      <div className="flex-1">
        <Header title="My Appointments" userRole="patient" />
        <main className="p-6">
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold mb-4">Appointments</h3>
            <table className="w-full text-sm"><thead><tr className="text-left text-gray-600"><th>ID</th><th>Doctor</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>{list.map(l=> <tr key={l.id} className="border-t"><td className="py-2">{l.id}</td><td>{l.doctor}</td><td>{l.date}</td><td>{l.status}</td><td><button className="px-2 py-1 border rounded">Reschedule</button></td></tr>)}</tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  )
}
