import React, { useState } from 'react'
import Sidebar from '../../components/Sidebar'
import Header from '../../components/Header'

const dummy = [
  { id:'A-001', patient:'John Doe', time:'09:00', status:'pending' },
  { id:'A-002', patient:'Mary P', time:'09:30', status:'confirmed' },
  { id:'A-003', patient:'Ali K', time:'10:15', status:'cancelled' }
]

export default function ClinicAppointments(){
  const [appointments,setAppointments]=useState(dummy)

  const handleAction=(id,action)=>{
    setAppointments(prev=>prev.map(a=>a.id===id?{...a,status:action}:a))
  }

  return (
    <div className="flex h-screen">
      <Sidebar role="clinic" />
      <div className="flex-1">
        <Header title="Clinic Appointments" userRole="clinic" />
        <main className="p-6">
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold mb-4">Appointments</h3>
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-600"><th>ID</th><th>Patient</th><th>Time</th><th>Status</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {appointments.map(a=> (
                  <tr key={a.id} className="border-t">
                    <td className="py-2">{a.id}</td>
                    <td>{a.patient}</td>
                    <td>{a.time}</td>
                    <td className="py-2">{a.status}</td>
                    <td className="py-2 space-x-2">
                      <button onClick={()=>handleAction(a.id,'confirmed')} className="px-2 py-1 bg-green-600 text-white rounded">Approve</button>
                      <button onClick={()=>handleAction(a.id,'rejected')} className="px-2 py-1 bg-red-600 text-white rounded">Reject</button>
                      <button onClick={()=>handleAction(a.id,'rescheduled')} className="px-2 py-1 border rounded">Reschedule</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  )
}
