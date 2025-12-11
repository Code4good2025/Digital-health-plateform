import React from 'react'
import { motion } from 'framer-motion'
import Header from '../../components/Header'
import Sidebar from '../../components/Sidebar'
import StatCard from '../../components/Modals' // StatCard is exported from Modals.jsx

const stats = {
  totalClinics: 124,
  activeDoctors: 842,
  registeredPatients: 45230,
  todaysAppointments: 312,
  pendingApprovals: 8,
  revenue: 125430.75
}

export default function AdminDashboard() {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar role="admin" />
      <div className="flex-1 flex flex-col">
        <Header title="Admin Dashboard" userRole="admin" />
        <main className="p-6">
          <motion.div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4" initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.5}}>
            <div className="bg-white shadow rounded-lg p-4">
              <h4 className="text-sm text-gray-500">Total Clinics</h4>
              <div className="text-2xl font-bold">{stats.totalClinics}</div>
            </div>
            <div className="bg-white shadow rounded-lg p-4">
              <h4 className="text-sm text-gray-500">Active Doctors</h4>
              <div className="text-2xl font-bold">{stats.activeDoctors}</div>
            </div>
            <div className="bg-white shadow rounded-lg p-4">
              <h4 className="text-sm text-gray-500">Registered Patients</h4>
              <div className="text-2xl font-bold">{stats.registeredPatients.toLocaleString()}</div>
            </div>
            <div className="bg-white shadow rounded-lg p-4">
              <h4 className="text-sm text-gray-500">Today's Appointments</h4>
              <div className="text-2xl font-bold">{stats.todaysAppointments}</div>
            </div>
            <div className="bg-white shadow rounded-lg p-4">
              <h4 className="text-sm text-gray-500">Pending Approvals</h4>
              <div className="text-2xl font-bold text-yellow-600">{stats.pendingApprovals}</div>
            </div>
            <div className="bg-white shadow rounded-lg p-4">
              <h4 className="text-sm text-gray-500">Revenue (24h)</h4>
              <div className="text-2xl font-bold text-green-600">${stats.revenue.toLocaleString()}</div>
            </div>
          </motion.div>

          <section className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="col-span-2 bg-white p-4 rounded shadow">
              <h3 className="font-semibold mb-4">Recent Activity</h3>
              <ul className="space-y-3 text-sm text-gray-700">
                <li>Clinic "Sunrise Health" approved by Admin</li>
                <li>Dr. A. Okoro registered (awaiting verification)</li>
                <li>Invoice #INV-2025-009 processed</li>
              </ul>
            </div>
            <div className="bg-white p-4 rounded shadow">
              <h3 className="font-semibold mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <button className="w-full bg-blue-600 text-white px-3 py-2 rounded">Approve Clinics</button>
                <button className="w-full bg-yellow-500 text-white px-3 py-2 rounded">Review Suspensions</button>
                <button className="w-full bg-green-600 text-white px-3 py-2 rounded">Export Financials</button>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}
