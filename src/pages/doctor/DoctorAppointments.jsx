import React, { useState } from 'react'
import Sidebar from '../../components/Sidebar'
import Header from '../../components/Header'

const dummy=[{id:'D-A1', patient:'Jane Doe', time:'10:00', status:'scheduled'},{id:'D-A2', patient:'Kevin B', time:'10:30', status:'waiting'}]

export default function DoctorAppointments(){
  const [list,setList]=useState(dummy)
  const startConsult=(id)=>{
    // integrate with VideoConsultation later
    setList(prev=>prev.map(i=>i.id===id?{...i,status:'in_consultation'}:i))
  }
  return (
    <div className="flex h-screen">
      <Sidebar role="doctor" />
      <div className="flex-1">
        <Header title="Doctor Appointments" userRole="doctor" />
        <main className="p-6">
          <div className="bg-white p-4 rounded shadow">
            <table className="w-full text-sm"><thead><tr className="text-left text-gray-600"><th>ID</th><th>Patient</th><th>Time</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {list.map(l=> <tr key={l.id} className="border-t"><td className="py-2">{l.id}</td><td>{l.patient}</td><td>{l.time}</td><td>{l.status}</td><td><button onClick={()=>startConsult(l.id)} className="px-2 py-1 bg-green-600 text-white rounded">Start</button></td></tr>)}
              </tbody></table>
          </div>
        </main>
      </div>
    </div>
  )
}
