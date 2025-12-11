import React, { useState } from 'react'
import Sidebar from '../../components/Sidebar'
import Header from '../../components/Header'
import { motion } from 'framer-motion'

const records = Array.from({length:8}).map((_,i)=>({id:`MR-${100+i}`, name:`Patient ${i+1}`, lastVisit:'2025-11-01', condition:'Hypertension'}))

export default function ClinicPatients(){
  const [list,setList]=useState(records)

  return (
    <div className="flex h-screen">
      <Sidebar role="clinic" />
      <div className="flex-1">
        <Header title="Clinic Patients" userRole="clinic" />
        <main className="p-6">
          <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.3}} className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold mb-4">Patient Records</h3>
            <input placeholder="Search patients" className="border rounded px-2 py-1 mb-3" />
            <table className="w-full text-sm">
              <thead><tr className="text-left text-gray-600"><th>ID</th><th>Name</th><th>Last Visit</th><th>Condition</th><th>Actions</th></tr></thead>
              <tbody>
                {list.map(r=> (
                  <tr key={r.id} className="border-t"><td className="py-2">{r.id}</td><td>{r.name}</td><td>{r.lastVisit}</td><td>{r.condition}</td><td><button className="px-2 py-1 border rounded">View</button></td></tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </main>
      </div>
    </div>
  )
}
