import React from 'react'
import Sidebar from '../../components/Sidebar'
import Header from '../../components/Header'

const staff = [
  { id: 'DR-001', name: 'Dr. A. Okoro', role: 'Doctor', status: 'online' },
  { id: 'NT-002', name: 'Nurse Joy', role: 'Nurse', status: 'offline' }
]

export default function ClinicStaff(){
  return (
    <div className="flex h-screen">
      <Sidebar role="clinic" />
      <div className="flex-1">
        <Header title="Clinic Staff" userRole="clinic" />
        <main className="p-6">
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold mb-4">Staff</h3>
            <table className="w-full text-sm">
              <thead><tr className="text-left text-gray-600"><th>ID</th><th>Name</th><th>Role</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {staff.map(s=> (
                  <tr key={s.id} className="border-t"><td className="py-2">{s.id}</td><td>{s.name}</td><td>{s.role}</td><td>{s.status}</td><td><button className="px-2 py-1 border rounded">Edit</button></td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  )
}
