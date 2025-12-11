import React from 'react'
import Sidebar from './Sidebar'
import '../styles/Dashboard.css'

export default function DashboardLayout({ children, activeTab = null, setActiveTab = () => {}, onLogout = null, title = 'Dashboard', userRole = 'clinic' }) {

  return (
    <div className={`dashboard-root role-${userRole}`}>
      <Sidebar role={userRole} activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className={`dashboard-main with-sidebar`}>
        <header className="dashboard-topbar">
          <div className="topbar-left">
            <button className="topbar-toggle" aria-label="Toggle sidebar">☰</button>
            <div className="topbar-breadcrumb">{title}</div>
          </div>
          <div className="topbar-right">
            <input className="topbar-search" placeholder="Search patients, appointments..." />
            <div className="topbar-avatar">👤</div>
            {onLogout && <button className="topbar-logout" onClick={onLogout} title="Logout">🚪</button>}
          </div>
        </header>

        <main className="dashboard-content">
          {children}
        </main>
      </div>
    </div>
  )
}

