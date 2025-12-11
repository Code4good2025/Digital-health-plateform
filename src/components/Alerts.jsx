import React from 'react'

export default function Alerts() {
  const alerts = [
    { id: 1, type: 'danger', message: '⚠️ Drug batch CHL-2025-001 expires in 4 days' },
    { id: 2, type: 'warning', message: '⚠️ Low stock: Amoxicillin 250mg (45 units remaining)' },
    { id: 3, type: 'warning', message: '⚠️ Payment reminder: Invoice #INV-2025-001 due today' },
    { id: 4, type: 'info', message: 'ℹ️ Telemedicine session scheduled for 2pm today' }
  ]

  return (
    <div className="alerts-container">
      <h3>📢 Alerts & Notifications</h3>
      <div className="alerts-list">
        {alerts.map(alert => (
          <div key={alert.id} className={`alert alert-${alert.type}`}>
            {alert.message}
          </div>
        ))}
      </div>
    </div>
  )
}
