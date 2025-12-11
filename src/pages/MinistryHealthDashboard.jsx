import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'

export default function MinistryDashboard() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const menuItems = [
    { icon: '📊', label: 'Dashboard', path: '/ministry-dashboard', color: 'from-emerald-500 to-emerald-600' },
    { icon: '🏥', label: 'Clinic Performance', path: '/ministry-clinics', color: 'from-blue-500 to-blue-600' },
    { icon: '📈', label: 'National Analytics', path: '/ministry-analytics', color: 'from-purple-500 to-purple-600' },
    { icon: '🦠', label: 'Disease Trends', path: '/ministry-disease', color: 'from-red-500 to-red-600' },
    { icon: '⚠️', label: 'Outbreak Alerts', path: '/ministry-outbreaks', color: 'from-orange-500 to-orange-600' },
    { icon: '🏨', label: 'Bed Occupancy', path: '/ministry-beds', color: 'from-cyan-500 to-cyan-600' },
    { icon: '📋', label: 'Reports', path: '/ministry-reports', color: 'from-pink-500 to-pink-600' },
    { icon: '⚙️', label: 'Settings', path: '/ministry-settings', color: 'from-slate-600 to-slate-700' }
  ]

  const stats = [
    { label: 'Total Patients', value: '2,451', icon: '👥', color: 'bg-gradient-to-br from-blue-400 to-blue-600' },
    { label: 'Active Clinics', value: '145', icon: '🏥', color: 'bg-gradient-to-br from-green-400 to-green-600' },
    { label: 'Bed Occupancy', value: '78%', icon: '🏨', color: 'bg-gradient-to-br from-yellow-400 to-yellow-600' },
    { label: 'Disease Alerts', value: '12', icon: '🦠', color: 'bg-gradient-to-br from-red-400 to-red-600' }
  ]

  const handleLogout = async () => {
    logout()
    navigate('/login/ministry')
  }

  const handleNavigation = (path) => {
    navigate(path)
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50 to-slate-100">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-80' : 'w-28'} transition-all duration-300 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white shadow-2xl fixed h-screen overflow-y-auto z-50`}>
        <div className="p-6 border-b border-slate-700">
          <div className="flex items-center justify-between">
            <div className={`flex items-center gap-3 ${!sidebarOpen && 'justify-center'}`}>
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-lg flex items-center justify-center text-xl font-bold">
                🏛️
              </div>
              {sidebarOpen && <div>
                <h2 className="font-bold text-lg">Health Ministry</h2>
                <p className="text-xs text-slate-400">National Portal</p>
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

        <div className={`px-6 py-4 border-b border-slate-700 ${!sidebarOpen && 'flex justify-center'}`}>
          {sidebarOpen ? (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold">
                {user?.name?.charAt(0).toUpperCase() || 'M'}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold truncate">{user?.name || 'Ministry'}</p>
                <p className="text-xs text-slate-400">Administrator</p>
              </div>
            </div>
          ) : (
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold">
              {user?.name?.charAt(0).toUpperCase() || 'M'}
            </div>
          )}
        </div>

        <nav className="px-3 py-6 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.label}
              onClick={() => handleNavigation(item.path)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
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
        <div className="bg-white border-b border-gray-200 shadow-sm">
          <div className="px-6 py-4 flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">National Health Dashboard</h1>
              <p className="text-sm text-gray-600 mt-1">Real-time health system overview</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-emerald-600">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
              <p className="text-xs text-gray-500">{new Date().toLocaleDateString()}</p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-auto">
          <div className="p-6 space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, idx) => (
                <div key={idx} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border-l-4 border-emerald-500">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`${stat.color} p-4 rounded-lg text-white text-2xl`}>{stat.icon}</div>
                    <span className="text-sm font-semibold text-green-600">↑ 8%</span>
                  </div>
                  <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Top Clinics Performance */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Top Performing Clinics</h2>
                <a href="#" className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">View All →</a>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Clinic Name</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Location</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Patients</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Performance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {[
                      { name: 'Central Hospital', location: 'Freetown', patients: 542, score: 94 },
                      { name: 'East Clinic', location: 'Kenema', patients: 381, score: 91 },
                      { name: 'North Medical Center', location: 'Makeni', patients: 298, score: 88 },
                      { name: 'South Health Unit', location: 'Bo', patients: 245, score: 85 }
                    ].map((clinic, idx) => (
                      <tr key={idx} className="hover:bg-gray-50 transition">
                        <td className="px-6 py-3 text-sm font-medium text-gray-900">{clinic.name}</td>
                        <td className="px-6 py-3 text-sm text-gray-600">{clinic.location}</td>
                        <td className="px-6 py-3 text-sm text-gray-600">{clinic.patients}</td>
                        <td className="px-6 py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-24 bg-gray-200 rounded-full h-2">
                              <div className="bg-green-500 h-2 rounded-full" style={{width: `${clinic.score}%`}}></div>
                            </div>
                            <span className="text-sm font-semibold text-gray-700">{clinic.score}%</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Disease Trends & Alerts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="font-bold text-gray-900 mb-4">📊 Top Diseases This Month</h3>
                <div className="space-y-3">
                  {[
                    { disease: 'Malaria', cases: 542, trend: '↑ 12%' },
                    { disease: 'Typhoid', cases: 301, trend: '↑ 8%' },
                    { disease: 'Pneumonia', cases: 189, trend: '↓ 3%' },
                    { disease: 'Diabetes', cases: 156, trend: '↑ 5%' }
                  ].map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                      <div>
                        <p className="font-medium text-gray-900">{item.disease}</p>
                        <p className="text-sm text-gray-600">{item.cases} cases</p>
                      </div>
                      <span className={`text-sm font-semibold ${item.trend.startsWith('↑') ? 'text-red-600' : 'text-green-600'}`}>
                        {item.trend}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-red-50 border-l-4 border-red-600 rounded-lg p-6">
                <h3 className="font-bold text-red-900 mb-4">⚠️ Active Outbreak Alerts</h3>
                <ul className="space-y-3 text-sm text-red-800">
                  <li className="flex gap-2">
                    <span>🔴</span>
                    <div>
                      <p className="font-semibold">Malaria Outbreak - Bombali District</p>
                      <p>42 confirmed cases, 3 deaths</p>
                    </div>
                  </li>
                  <li className="flex gap-2">
                    <span>🟡</span>
                    <div>
                      <p className="font-semibold">Pneumonia Cluster - Urban Areas</p>
                      <p>28 suspected cases under investigation</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
