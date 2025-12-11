import React from 'react'
import Sidebar from '../../components/Sidebar'
import Header from '../../components/Header'

const records = [{id:'R-100', date:'2025-11-20', summary:'Routine check - stable.'}]

export default function PatientRecords(){
  return (
    <div className="flex h-screen">
      <Sidebar role="patient" />
      <div className="flex-1">
        <Header title="Medical Records" userRole="patient" />
        <main className="p-6">
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold mb-4">Records</h3>
            <ul className="space-y-3">
              {records.map(r=> <li key={r.id} className="border p-3 rounded"><div className="text-sm text-gray-500">{r.date}</div><div>{r.summary}</div></li>)}
            </ul>
          </div>
        </main>
      </div>
    </div>
  )
}
