import React, { useState } from 'react'
import Sidebar from '../../components/Sidebar'
import Header from '../../components/Header'
import { motion } from 'framer-motion'

const dummyClinics = [
  { id: 'CL-001', name: 'Sunrise Health', location: 'Lagos', status: 'pending', category: 'General' },
  { id: 'CL-002', name: 'Green Valley Clinic', location: 'Abuja', status: 'active', category: 'Pediatrics' },
  { id: 'CL-003', name: 'Mountain Care', location: 'Kano', status: 'suspended', category: 'General' }
]

export default function ClinicsManagement() {
  const [clinics, setClinics] = useState(dummyClinics)

  const handleAction = (id, action) => {
    // Placeholder for API-ready actions (approve/suspend/delete)
    setClinics(prev => prev.map(c => c.id === id ? { ...c, status: action === 'approve' ? 'active' : action === 'suspend' ? 'suspended' : 'deleted' } : c))
  }

  return (
    <div className="flex h-screen">
      <Sidebar role="admin" />
      <div className="flex-1">
        <Header title="Clinics Management" userRole="admin" />
        <main className="p-6">
          <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.4}}>
            <div className="bg-white p-4 rounded shadow">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">All Clinics</h3>
                <div className="flex items-center space-x-2">
                  <input placeholder="Search clinics" className="border rounded px-2 py-1" />
                  <select className="border rounded px-2 py-1">
                    <option value="">All Locations</option>
                    <option>Abuja</option>
                    <option>Lagos</option>
                  </select>
                </div>
              </div>

              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-gray-600">
                    <th className="py-2">ID</th>
                    <th>Name</th>
                    <th>Location</th>
                    <th>Category</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {clinics.filter(c => c.status !== 'deleted').map(c => (
                    <tr key={c.id} className="border-t">
                      <td className="py-2">{c.id}</td>
                      <td>{c.name}</td>
                      <td>{c.location}</td>
                      <td>{c.category}</td>
                      <td className={`py-2 font-medium ${c.status==='active'? 'text-green-600': c.status==='pending' ? 'text-yellow-600' : 'text-red-600'}`}>{c.status}</td>
                      <td className="py-2 space-x-2">
                        <button onClick={() => handleAction(c.id, 'approve')} className="px-2 py-1 bg-green-600 text-white rounded">Approve</button>
                        <button onClick={() => handleAction(c.id, 'suspend')} className="px-2 py-1 bg-yellow-500 text-white rounded">Suspend</button>
                        <button onClick={() => handleAction(c.id, 'delete')} className="px-2 py-1 bg-red-600 text-white rounded">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  )
}
