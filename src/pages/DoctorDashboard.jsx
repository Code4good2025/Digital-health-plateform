import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'

export default function DoctorDashboard() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const menuItems = [
    { icon: '📊', label: 'Dashboard', path: '/doctor-dashboard', color: 'from-blue-500 to-blue-600' },
    { icon: '👥', label: 'My Patients', path: '/doctor-patients', color: 'from-green-500 to-green-600' },
    { icon: '📋', label: 'Patient Records', path: '/doctor-records', color: 'from-purple-500 to-purple-600' },
    { icon: '💬', label: 'Consultations', path: '/doctor-consultations', color: 'from-cyan-500 to-cyan-600' },
    { icon: '📹', label: 'Telemedicine', path: '/doctor-telemedicine', color: 'from-pink-500 to-pink-600' },
    { icon: '📝', label: 'Prescriptions', path: '/doctor-prescriptions', color: 'from-amber-500 to-amber-600' },
    { icon: '🔬', label: 'Lab Requests', path: '/doctor-lab-requests', color: 'from-indigo-500 to-indigo-600' },
    { icon: '⚙️', label: 'Settings', path: '/doctor-settings', color: 'from-slate-600 to-slate-700' }
  ]

  const todayStats = [
    { label: 'Appointments Today', value: 12, icon: '📅', color: 'bg-gradient-to-br from-blue-400 to-blue-600' },
    { label: 'Pending Consultations', value: 5, icon: '💬', color: 'bg-gradient-to-br from-cyan-400 to-cyan-600' },
    { label: 'Lab Results to Review', value: 8, icon: '🔬', color: 'bg-gradient-to-br from-purple-400 to-purple-600' },
    { label: 'Prescriptions Issued', value: 15, icon: '📝', color: 'bg-gradient-to-br from-amber-400 to-amber-600' }
  ]

  const recentPatients = [
    { id: 1, name: 'John Doe', condition: 'Hypertension', lastVisit: '2 hours ago', status: 'stable' },
    { id: 2, name: 'Jane Mwangi', condition: 'Diabetes', lastVisit: '1 day ago', status: 'improving' },
    { id: 3, name: 'Amara Sesay', condition: 'Malaria', lastVisit: '3 days ago', status: 'recovered' },
    { id: 4, name: 'Mohamed Bangura', condition: 'Fever', lastVisit: '5 hours ago', status: 'monitoring' },
    { id: 5, name: 'Fatima Koroma', condition: 'Pneumonia', lastVisit: '12 hours ago', status: 'improving' }
  ]

  const handleLogout = async () => {
    logout()
    navigate('/login/clinic')
  }

  const handleNavigation = (path) => {
    navigate(path)
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      {/* Sidebar Navigation */}
      <div className={`${sidebarOpen ? 'w-80' : 'w-28'} transition-all duration-300 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white shadow-2xl fixed h-screen overflow-y-auto z-50`}>
        {/* Sidebar Header */}
        <div className="p-6 border-b border-slate-700">
          <div className="flex items-center justify-between">
            <div className={`flex items-center gap-3 ${!sidebarOpen && 'justify-center'}`}>
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center text-xl font-bold">
                🩺
              </div>
              {sidebarOpen && <div>
                <h2 className="font-bold text-lg">Doctor Hub</h2>
                <p className="text-xs text-slate-400">Medical Portal</p>
              </div>}
            </div>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-slate-700 rounded-lg transition"
            >
              {sidebarOpen ? '◀' : '▶'}
            </button>
          </div>
        </div>

        {/* User Info */}
        <div className={`px-6 py-4 border-b border-slate-700 ${!sidebarOpen && 'flex justify-center'}`}>
          {sidebarOpen ? (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white font-bold">
                {user?.name?.charAt(0).toUpperCase() || 'D'}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold truncate">{user?.name || 'Dr. Doctor'}</p>
                <p className="text-xs text-slate-400">Physician</p>
              </div>
            </div>
          ) : (
            <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white font-bold">
              {user?.name?.charAt(0).toUpperCase() || 'D'}
            </div>
          )}
        </div>

        {/* Navigation Menu */}
        <nav className="px-3 py-6 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.label}
              onClick={() => handleNavigation(item.path)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                window.location.pathname === item.path
                  ? `bg-gradient-to-r ${item.color} text-white shadow-lg`
                  : 'hover:bg-slate-700 text-slate-200'
              }`}
              title={!sidebarOpen ? item.label : ''}
            >
              <span className="text-xl">{item.icon}</span>
              {sidebarOpen && <span className="font-medium text-sm">{item.label}</span>}
            </button>
          ))}
        </nav>

        {/* Logout Button */}
        <div className="px-3 py-4 border-t border-slate-700 mt-auto">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-red-600 hover:bg-red-700 transition text-white"
            title={!sidebarOpen ? 'Logout' : ''}
          >
            <span className="text-xl">🚪</span>
            {sidebarOpen && <span className="font-medium text-sm">Logout</span>}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className={`${sidebarOpen ? 'ml-80' : 'ml-28'} transition-all duration-300 flex-1 flex flex-col overflow-hidden`}>
        {/* Top Navigation Bar */}
        <div className="bg-white border-b border-gray-200 shadow-sm">
          <div className="px-6 py-4 flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Doctor Dashboard</h1>
              <p className="text-sm text-gray-600 mt-1">Welcome, Dr. {user?.name || 'Doctor'}</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-blue-600">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
              <p className="text-xs text-gray-500">{new Date().toLocaleDateString()}</p>
            </div>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-auto">
          <div className="p-6 space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {todayStats.map((stat, idx) => (
                <div key={idx} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border-l-4 border-transparent hover:border-blue-500">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`${stat.color} p-4 rounded-lg text-white text-2xl`}>{stat.icon}</div>
                    <span className="text-sm font-semibold text-green-600">↑ 12%</span>
                  </div>
                  <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Patient List */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">My Recent Patients</h2>
                <a href="#" className="text-blue-600 hover:text-blue-700 text-sm font-medium">View All →</a>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="px-6 py-3 text-left text-xs md:text-sm font-semibold text-gray-700">Patient Name</th>
                      <th className="px-6 py-3 text-left text-xs md:text-sm font-semibold text-gray-700">Condition</th>
                      <th className="px-6 py-3 text-left text-xs md:text-sm font-semibold text-gray-700">Last Visit</th>
                      <th className="px-6 py-3 text-left text-xs md:text-sm font-semibold text-gray-700">Status</th>
                      <th className="px-6 py-3 text-left text-xs md:text-sm font-semibold text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {recentPatients.map((patient) => (
                      <tr key={patient.id} className="hover:bg-gray-50 transition">
                        <td className="px-6 py-3 text-sm text-gray-900 font-medium">{patient.name}</td>
                        <td className="px-6 py-3 text-sm text-gray-600">{patient.condition}</td>
                        <td className="px-6 py-3 text-sm text-gray-600">{patient.lastVisit}</td>
                        <td className="px-6 py-3">
                          <span className={`inline-block px-3 py-1 rounded-full text-xs md:text-sm font-medium ${
                            patient.status === 'stable' ? 'bg-green-100 text-green-800' :
                            patient.status === 'improving' ? 'bg-blue-100 text-blue-800' :
                            patient.status === 'recovered' ? 'bg-emerald-100 text-emerald-800' :
                            'bg-amber-100 text-amber-800'
                          }`}>
                            {patient.status}
                          </span>
                        </td>
                        <td className="px-6 py-3">
                          <button className="px-3 py-1 md:px-4 md:py-2 bg-blue-600 text-white text-xs md:text-sm font-medium rounded hover:bg-blue-700 transition">
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { label: 'New Diagnosis', icon: '📝' },
                  { label: 'Issue Prescription', icon: '💊' },
                  { label: 'Schedule Appointment', icon: '📅' },
                  { label: 'Request Lab Test', icon: '🔬' }
                ].map((action, idx) => (
                  <button key={idx} className="p-4 bg-gradient-to-br from-gray-50 to-gray-100 hover:from-blue-50 hover:to-blue-100 rounded-lg transition text-center border border-gray-200 hover:border-blue-300">
                    <div className="text-2xl mb-2">{action.icon}</div>
                    <p className="text-xs font-medium text-gray-700">{action.label}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
