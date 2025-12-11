import React from 'react'
import ClinicSidebar from '../components/ClinicSidebar'
import '../styles/Dashboard.css'
import '../styles/ClinicDashboard.css'

export default function ClinicBillingPage() {
  const transactions = [
    { id: 1, patientName: 'John Doe', service: 'Consultation', amount: 5000, status: 'paid', date: '2024-01-15' },
    { id: 2, patientName: 'Jane Mwangi', service: 'Lab Test', amount: 3500, status: 'pending', date: '2024-01-14' },
    { id: 3, patientName: 'Mark Kipchoge', service: 'Surgery', amount: 50000, status: 'paid', date: '2024-01-13' },
  ]

  return (
    <div className="clinic-dashboard-layout">
      <ClinicSidebar />
      <div className="clinic-main-content">
        <div className="clinic-header">
          <h1>💰 Billing & Payments</h1>
          <p className="clinic-header-subtitle">Consultation fees, payment tracking, insurance management</p>
        </div>
        
        <div className="clinic-section">
          <h2>Billing Overview</h2>
          <div className="clinic-stats-grid">
            <div className="clinic-stat-card">
              <div className="stat-icon" style={{background: '#dcfce7'}}>💵</div>
              <div className="stat-content">
                <div className="stat-value">₦58,500</div>
                <div className="stat-label">Today's Revenue</div>
              </div>
            </div>
            <div className="clinic-stat-card">
              <div className="stat-icon" style={{background: '#fef08a'}}>⏳</div>
              <div className="stat-content">
                <div className="stat-value">₦3,500</div>
                <div className="stat-label">Pending Payment</div>
              </div>
            </div>
            <div className="clinic-stat-card">
              <div className="stat-icon" style={{background: '#e0e7ff'}}>📊</div>
              <div className="stat-content">
                <div className="stat-value">24</div>
                <div className="stat-label">Transactions</div>
              </div>
            </div>
          </div>
        </div>

        <div className="clinic-section">
          <h2>Recent Transactions</h2>
          <table className="clinic-table">
            <thead>
              <tr>
                <th>Patient Name</th>
                <th>Service</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(t => (
                <tr key={t.id}>
                  <td>{t.patientName}</td>
                  <td>{t.service}</td>
                  <td>₦{t.amount.toLocaleString()}</td>
                  <td><span className={`status-badge status-${t.status}`}>{t.status}</span></td>
                  <td>{t.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
