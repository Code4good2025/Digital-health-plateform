import React from 'react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'

const dummyNotifications = Array.from({length:12}).map((_,i)=>({id:i+1, type: i%3===0 ? 'system' : i%3===1 ? 'appointment' : 'billing', title: `Notification ${i+1}`, body: 'This is a sample notification.', time: '2h ago'}))

export default function NotificationCenter(){
  return (
    <div className="flex h-screen">
      <Sidebar role="patient" />
      <div className="flex-1">
        <Header title="Notifications" />
        <main className="p-6">
          <div className="bg-white p-4 rounded shadow max-w-3xl">
            <h3 className="text-lg font-semibold mb-4">Notifications</h3>
            <div className="space-y-3 max-h-96 overflow-auto">
              {dummyNotifications.map(n=> (
                <div key={n.id} className="p-3 border rounded">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-medium">{n.title}</div>
                      <div className="text-sm text-gray-600">{n.body}</div>
                    </div>
                    <div className="text-xs text-gray-500">{n.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
