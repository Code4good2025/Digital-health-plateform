import React from 'react'
import Sidebar from '../../components/Sidebar'
import Header from '../../components/Header'
import { motion } from 'framer-motion'

const dummy = { todaysAppointments: 24, patients: 542, doctorsAvailable: 6, revenue: 2340 }

export default function ClinicDashboard(){
  return (
    <div className="flex h-screen">
      <Sidebar role="clinic" />
      <div className="flex-1">
        <Header title="Clinic Dashboard" userRole="clinic" />
        <main className="p-6">
          <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.4}} className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded shadow">
              <div className="text-sm text-gray-500">Today's Appointments</div>
              <div className="text-2xl font-bold">{dummy.todaysAppointments}</div>
            </div>
            <div className="bg-white p-4 rounded shadow">
              <div className="text-sm text-gray-500">Patients</div>
              <div className="text-2xl font-bold">{dummy.patients}</div>
            </div>
            <div className="bg-white p-4 rounded shadow">
              <div className="text-sm text-gray-500">Available Doctors</div>
              <div className="text-2xl font-bold">{dummy.doctorsAvailable}</div>
            </div>
            <div className="bg-white p-4 rounded shadow">
              <div className="text-sm text-gray-500">Revenue</div>
              <div className="text-2xl font-bold text-green-600">${dummy.revenue}</div>
            </div>
          </motion.div>

          <section className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="col-span-2 bg-white p-4 rounded shadow">
              <h3 className="font-semibold mb-4">Appointment Overview</h3>
              <p className="text-sm text-gray-600">Today: 24 | Upcoming: 18 | Pending approvals: 2</p>
            </div>
            <div className="bg-white p-4 rounded shadow">
              <h3 className="font-semibold mb-4">Telemedicine Queue</h3>
              <p className="text-sm text-gray-600">2 patients waiting</p>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}
