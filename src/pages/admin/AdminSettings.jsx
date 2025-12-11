import React, { useState } from 'react'
import Sidebar from '../../components/Sidebar'
import Header from '../../components/Header'

export default function AdminSettings(){
  const [emailFrom, setEmailFrom] = useState('noreply@dhp.example')
  const [smsSender, setSmsSender] = useState('DHP-SMS')
  const [maintenance, setMaintenance] = useState(false)

  return (
    <div className="flex h-screen">
      <Sidebar role="admin" />
      <div className="flex-1">
        <Header title="Admin Settings" userRole="admin" />
        <main className="p-6">
          <div className="bg-white p-4 rounded shadow max-w-3xl">
            <h3 className="text-lg font-semibold mb-4">Email & SMS Settings</h3>
            <div className="grid grid-cols-1 gap-3">
              <label className="block">From Email
                <input value={emailFrom} onChange={e=>setEmailFrom(e.target.value)} className="mt-1 w-full border rounded px-2 py-1" />
              </label>
              <label className="block">SMS Sender
                <input value={smsSender} onChange={e=>setSmsSender(e.target.value)} className="mt-1 w-full border rounded px-2 py-1" />
              </label>
              <label className="flex items-center space-x-3">
                <input type="checkbox" checked={maintenance} onChange={e=>setMaintenance(e.target.checked)} />
                <span>Put system into maintenance mode</span>
              </label>
              <div className="pt-2">
                <button className="px-4 py-2 bg-blue-600 text-white rounded">Save Settings</button>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded shadow max-w-3xl mt-6">
            <h3 className="text-lg font-semibold mb-4">Subscription & Roles</h3>
            <p className="text-sm text-gray-600">Manage system roles, subscription plans and other settings here. This section is API-ready.</p>
          </div>
        </main>
      </div>
    </div>
  )
}
