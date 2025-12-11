import React from 'react'
import Sidebar from '../../components/Sidebar'
import Header from '../../components/Header'

const pts = Array.from({length:6}).map((_,i)=>({id:`P-0${i+1}`, name:`Patient ${i+1}`, lastVisit:'2025-11-11', condition:'Diabetes'}))

export default function DoctorPatients(){
  return (
    <div className="flex h-screen">
      <Sidebar role="doctor" />
      <div className="flex-1">
        <Header title="My Patients" userRole="doctor" />
        <main className="p-6">
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold mb-3">Patients</h3>
            <table className="w-full text-sm"><thead><tr className="text-left text-gray-600"><th>ID</th><th>Name</th><th>Last Visit</th><th>Condition</th></tr></thead>
              <tbody>{pts.map(p=> <tr key={p.id} className="border-t"><td className="py-2">{p.id}</td><td>{p.name}</td><td>{p.lastVisit}</td><td>{p.condition}</td></tr>)}</tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  )
}
