import React from 'react'
import ClinicSidebar from '../components/ClinicSidebar'
import '../styles/Dashboard.css'
import '../styles/ClinicDashboard.css'

export default function ClinicPharmacyPage() {
  return (
    <div className="clinic-dashboard-layout">
      <ClinicSidebar />
      <div className="clinic-main-content">
        <div className="clinic-header">
          <h1>💊 Pharmacy Management</h1>
          <p className="clinic-header-subtitle">Manage drug inventory, dispense drugs, verify with QR codes</p>
        </div>
        <div className="clinic-section">
          <h2>Drug Inventory</h2>
          <div className="clinic-stats-grid">
            <div className="clinic-stat-card">
              <div className="stat-icon" style={{background: '#e0f2fe'}}>💊</div>
              <div className="stat-content">
                <div className="stat-value">156</div>
                <div className="stat-label">Total Drugs</div>
              </div>
            </div>
            <div className="clinic-stat-card">
              <div className="stat-icon" style={{background: '#fef3c7'}}>⚠️</div>
              <div className="stat-content">
                <div className="stat-value">8</div>
                <div className="stat-label">Low Stock</div>
              </div>
            </div>
            <div className="clinic-stat-card">
              <div className="stat-icon" style={{background: '#fee2e2'}}>❌</div>
              <div className="stat-content">
                <div className="stat-value">3</div>
                <div className="stat-label">Expired</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
