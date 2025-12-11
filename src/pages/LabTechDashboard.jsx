import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'

export default function LabTechDashboard() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const menuItems = [
    { icon: '🔬', label: 'Dashboard', path: '/labtech-dashboard', color: 'from-indigo-500 to-indigo-600' },
    { icon: '📋', label: 'Test Orders', path: '/labtech-tests', color: 'from-blue-500 to-blue-600' },
    { icon: '📊', label: 'Results', path: '/labtech-results', color: 'from-purple-500 to-purple-600' },
    { icon: '📤', label: 'Upload Files', path: '/labtech-upload', color: 'from-green-500 to-green-600' },
    { icon: '🔔', label: 'Notifications', path: '/labtech-notifications', color: 'from-yellow-500 to-yellow-600' },
    { icon: '👥', label: 'Patients', path: '/labtech-patients', color: 'from-pink-500 to-pink-600' },
    { icon: '📈', label: 'Analytics', path: '/labtech-analytics', color: 'from-cyan-500 to-cyan-600' },
    { icon: '⚙️', label: 'Settings', path: '/labtech-settings', color: 'from-slate-600 to-slate-700' }
  ]

  const stats = [
    { label: 'Tests Today', value: 32, icon: '🔬', color: 'bg-gradient-to-br from-indigo-400 to-indigo-600' },
    { label: 'Pending Results', value: 12, icon: '⏳', color: 'bg-gradient-to-br from-orange-400 to-orange-600' },
    { label: 'Completed Today', value: 28, icon: '✅', color: 'bg-gradient-to-br from-green-400 to-green-600' },
    { label: 'To Upload', value: 5, icon: '📤', color: 'bg-gradient-to-br from-blue-400 to-blue-600' }
  ]

  const handleLogout = async () => {
    logout()
    navigate('/login/clinic')
  }

  const handleNavigation = (path) => {
    navigate(path)
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-slate-100">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-80' : 'w-28'} transition-all duration-300 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white shadow-2xl fixed h-screen overflow-y-auto z-50`}>
        <div className="p-6 border-b border-slate-700">
          <div className="flex items-center justify-between">
            <div className={`flex items-center gap-3 ${!sidebarOpen && 'justify-center'}`}>
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-400 to-indigo-600 rounded-lg flex items-center justify-center text-xl font-bold">
                🔬
              </div>
              {sidebarOpen && <div>
                <h2 className="font-bold text-lg">LabTrack</h2>
                <p className="text-xs text-slate-400">Lab System</p>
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
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-400 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
                {user?.name?.charAt(0).toUpperCase() || 'L'}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold truncate">{user?.name || 'Lab Tech'}</p>
                <p className="text-xs text-slate-400">Laboratory Staff</p>
              </div>
            </div>
          ) : (
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-400 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
              {user?.name?.charAt(0).toUpperCase() || 'L'}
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
              <h1 className="text-3xl font-bold text-gray-900">Laboratory Dashboard</h1>
              <p className="text-sm text-gray-600 mt-1">Test management and result recording</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-indigo-600">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
              <p className="text-xs text-gray-500">{new Date().toLocaleDateString()}</p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-auto">
          <div className="p-6 space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, idx) => (
                <div key={idx} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border-l-4 border-indigo-500">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`${stat.color} p-4 rounded-lg text-white text-2xl`}>{stat.icon}</div>
                  </div>
                  <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Test Orders */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Active Test Orders</h2>
                <a href="#" className="text-indigo-600 hover:text-indigo-700 text-sm font-medium">View All →</a>
              </div>
              <div className="space-y-3">
                {[1, 2, 3, 4, 5].map((idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">Test Order #{1000 + idx}</p>
                      <p className="text-sm text-gray-600">Patient: {['John Doe', 'Jane Mwangi', 'Amara Sesay', 'Mohamed Bangura', 'Fatima Koroma'][idx - 1]} • Test: {'Blood Test, Malaria Test, Typhoid, Glucose, CBC'[idx - 1]}</p>
                    </div>
                    <button className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded hover:bg-indigo-700 transition">
                      Record Result
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Upload Status */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="font-bold text-gray-900 mb-4">📤 Files to Upload</h3>
                <div className="space-y-2 text-sm text-gray-700">
                  <p>✓ Test_001_Blood_Analysis.pdf</p>
                  <p>✓ Test_002_Xray_Scan.jpg</p>
                  <p>✓ Test_003_ECG_Report.pdf</p>
                  <p className="text-indigo-600 font-semibold">+2 more files</p>
                </div>
              </div>

              <div className="bg-indigo-50 border-l-4 border-indigo-600 rounded-lg p-6">
                <h3 className="font-bold text-indigo-900 mb-4">✅ Today's Summary</h3>
                <ul className="space-y-2 text-sm text-indigo-800">
                  <li>• 32 tests processed</li>
                  <li>• 28 results uploaded</li>
                  <li>• 12 pending notifications</li>
                  <li>• 0 errors</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
