import React from 'react'
import Sidebar from '../../components/Sidebar'
import Header from '../../components/Header'
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, BarChart, Bar, CartesianGrid } from 'recharts'

const registrations = [
  { month: 'Jan', value: 120 },{ month: 'Feb', value: 230 },{ month: 'Mar', value: 310 },{ month: 'Apr', value: 210 },{ month: 'May', value: 420 },{ month: 'Jun', value: 380 }
]

const appointments = [
  { month:'Jan', booked: 400, completed: 360 },{ month:'Feb', booked: 420, completed: 390 },{ month:'Mar', booked: 480, completed: 450 },{ month:'Apr', booked: 430, completed: 410 },{ month:'May', booked: 520, completed: 500 },{ month:'Jun', booked: 610, completed: 590 }
]

export default function AdminAnalytics(){
  return (
    <div className="flex h-screen">
      <Sidebar role="admin" />
      <div className="flex-1">
        <Header title="Admin Analytics" userRole="admin" />
        <main className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-4 rounded shadow">
              <h4 className="font-semibold mb-2">Monthly Registrations</h4>
              <div style={{height:240}}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={registrations}>
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="value" stroke="#8884d8" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white p-4 rounded shadow">
              <h4 className="font-semibold mb-2">Appointment Trends</h4>
              <div style={{height:240}}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={appointments}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="booked" fill="#82ca9d" />
                    <Bar dataKey="completed" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
