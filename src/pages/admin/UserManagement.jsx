import React, { useState } from 'react'
import Sidebar from '../../components/Sidebar'
import Header from '../../components/Header'

const dummyUsers = {
  doctors: Array.from({length:6}).map((_,i)=>({id:`DR-00${i+1}`, name:`Dr. Example ${i+1}`, role:'doctor', status: i%2===0 ? 'active' : 'inactive'})),
  patients: Array.from({length:8}).map((_,i)=>({id:`PT-00${i+1}`, name:`Patient ${i+1}`, role:'patient', status: 'active'})),
  clinics: Array.from({length:4}).map((_,i)=>({id:`CL-10${i+1}`, name:`Clinic ${i+1}`, role:'clinic', status: 'active'}))
}

export default function UserManagement(){
  const [tab, setTab] = useState('doctors')
  const [page, setPage] = useState(1)

  const list = dummyUsers[tab]

  return (
    <div className="flex h-screen">
      <Sidebar role="admin" />
      <div className="flex-1">
        <Header title="User Management" userRole="admin" />
        <main className="p-6">
          <div className="bg-white p-4 rounded shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="space-x-2">
                <button onClick={()=>setTab('doctors')} className={`px-3 py-1 rounded ${tab==='doctors'?'bg-blue-600 text-white':'border'}`}>Doctors</button>
                <button onClick={()=>setTab('patients')} className={`px-3 py-1 rounded ${tab==='patients'?'bg-blue-600 text-white':'border'}`}>Patients</button>
                <button onClick={()=>setTab('clinics')} className={`px-3 py-1 rounded ${tab==='clinics'?'bg-blue-600 text-white':'border'}`}>Clinics</button>
              </div>
              <div>
                <input placeholder="Search" className="border rounded px-2 py-1" />
              </div>
            </div>

            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-600">
                  <th className="py-2">ID</th>
                  <th>Name</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {list.slice((page-1)*5, page*5).map(u=> (
                  <tr className="border-t" key={u.id}>
                    <td className="py-2">{u.id}</td>
                    <td>{u.name}</td>
                    <td>{u.role}</td>
                    <td className="py-2">{u.status}</td>
                    <td className="py-2 space-x-2">
                      <button className="px-2 py-1 border rounded">View</button>
                      <button className="px-2 py-1 border rounded">Edit</button>
                      <button className="px-2 py-1 bg-red-600 text-white rounded">Deactivate</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-4 flex justify-between items-center">
              <div>Showing {Math.min(list.length, page*5)} of {list.length}</div>
              <div className="space-x-2">
                <button onClick={()=>setPage(p=>Math.max(1,p-1))} className="px-2 py-1 border rounded">Prev</button>
                <button onClick={()=>setPage(p=>p+1)} className="px-2 py-1 border rounded">Next</button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
