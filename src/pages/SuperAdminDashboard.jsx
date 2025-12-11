import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'

export default function SuperAdminDashboard() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const menuItems = [
    { icon: '👑', label: 'Dashboard', path: '/super-admin-dashboard', color: 'from-purple-500 to-purple-600' },
    { icon: '🏥', label: 'Manage Clinics', path: '/super-admin-clinics', color: 'from-blue-500 to-blue-600' },
    { icon: '👥', label: 'Manage Users', path: '/super-admin-users', color: 'from-green-500 to-green-600' },
    { icon: '🔐', label: 'Roles & Permissions', path: '/super-admin-roles', color: 'from-red-500 to-red-600' },
    { icon: '📊', label: 'System Analytics', path: '/super-admin-analytics', color: 'from-indigo-500 to-indigo-600' },
    { icon: '📋', label: 'Audit Logs', path: '/super-admin-logs', color: 'from-cyan-500 to-cyan-600' },
    { icon: '⚙️', label: 'Settings', path: '/super-admin-settings', color: 'from-orange-500 to-orange-600' },
    { icon: '🔔', label: 'System Alerts', path: '/super-admin-alerts', color: 'from-pink-500 to-pink-600' }
  ]

  const stats = [
    { label: 'Total Users', value: '8,543', icon: '👥', color: 'bg-gradient-to-br from-blue-400 to-blue-600' },
    { label: 'Active Clinics', value: '145', icon: '🏥', color: 'bg-gradient-to-br from-green-400 to-green-600' },
    { label: 'System Health', value: '99.9%', icon: '❤️', color: 'bg-gradient-to-br from-red-400 to-red-600' },
    { label: 'Revenue', value: '$245.3K', icon: '💰', color: 'bg-gradient-to-br from-yellow-400 to-yellow-600' }
  ]

  const handleLogout = async () => {
    logout()
    navigate('/login')
  }

  const handleNavigation = (path) => {
    navigate(path)
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-slate-100">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-80' : 'w-28'} transition-all duration-300 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white shadow-2xl fixed h-screen overflow-y-auto z-50`}>
        <div className="p-6 border-b border-slate-700">
          <div className="flex items-center justify-between">
            <div className={`flex items-center gap-3 ${!sidebarOpen && 'justify-center'}`}>
              <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg flex items-center justify-center text-xl font-bold">
                👑
              </div>
              {sidebarOpen && <div>
                <h2 className="font-bold text-lg">DHP Admin</h2>
                <p className="text-xs text-slate-400">Super Admin Console</p>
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
              <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                {user?.name?.charAt(0).toUpperCase() || 'A'}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold truncate">{user?.name || 'Admin'}</p>
                <p className="text-xs text-slate-400">Platform Owner</p>
              </div>
            </div>
          ) : (
            <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
              {user?.name?.charAt(0).toUpperCase() || 'A'}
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
              <h1 className="text-3xl font-bold text-gray-900">Platform Administration</h1>
              <p className="text-sm text-gray-600 mt-1">Global system management and oversight</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-purple-600">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
              <p className="text-xs text-gray-500">{new Date().toLocaleDateString()}</p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-auto">
          <div className="p-6 space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, idx) => (
                <div key={idx} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border-l-4 border-purple-500">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`${stat.color} p-4 rounded-lg text-white text-2xl`}>{stat.icon}</div>
                    <span className="text-sm font-semibold text-green-600">↑ 5%</span>
                  </div>
                  <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                </div>
              ))}
            </div>

            {/* System Status */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">System Status</h2>
                <div className="space-y-4">
                  {[
                    { service: 'Backend API', status: 'operational', uptime: '99.98%' },
                    { service: 'Frontend Services', status: 'operational', uptime: '99.95%' },
                    { service: 'Database', status: 'operational', uptime: '100%' },
                    { service: 'Email Service', status: 'operational', uptime: '99.92%' }
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-semibold text-gray-900">{item.service}</p>
                        <p className="text-xs text-gray-500">Uptime: {item.uptime}</p>
                      </div>
                      <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full">
                        ✓ {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Activity</h2>
                <div className="space-y-3 text-sm">
                  <div className="flex gap-3 p-3 bg-gray-50 rounded-lg">
                    <span>✓</span>
                    <div>
                      <p className="font-semibold text-gray-900">New clinic verified</p>
                      <p className="text-gray-600">Central General Hospital - 2 hours ago</p>
                    </div>
                  </div>
                  <div className="flex gap-3 p-3 bg-gray-50 rounded-lg">
                    <span>✓</span>
                    <div>
                      <p className="font-semibold text-gray-900">User roles updated</p>
                      <p className="text-gray-600">15 users modified - 4 hours ago</p>
                    </div>
                  </div>
                  <div className="flex gap-3 p-3 bg-gray-50 rounded-lg">
                    <span>⚠️</span>
                    <div>
                      <p className="font-semibold text-gray-900">System backup completed</p>
                      <p className="text-gray-600">Full database backup - 6 hours ago</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Top Clinics & Users */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">User Distribution by Type</h2>
                <a href="#" className="text-purple-600 hover:text-purple-700 text-sm font-medium">View Details →</a>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { type: 'Patients', count: 5243, icon: '👥' },
                  { type: 'Doctors', count: 342, icon: '🩺' },
                  { type: 'Clinic Admins', count: 145, icon: '👔' },
                  { type: 'Pharmacists', count: 98, icon: '💊' },
                  { type: 'Lab Techs', count: 167, icon: '🔬' },
                  { type: 'Ministry', count: 32, icon: '🏛️' },
                  { type: 'Super Admins', count: 1, icon: '👑' }
                ].map((item, idx) => (
                  <div key={idx} className="p-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg border border-gray-200">
                    <div className="text-3xl mb-2">{item.icon}</div>
                    <p className="text-sm font-semibold text-gray-900">{item.type}</p>
                    <p className="text-2xl font-bold text-purple-600 mt-1">{item.count}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
