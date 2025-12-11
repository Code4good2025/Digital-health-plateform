import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/useAuth'
import DashboardLayout from '../components/DashboardLayout'
import '../styles/Dashboard.css'

export default function BillingPage() {
  const { user, token } = useAuth()
  const [bills, setBills] = useState([])
  const [loading, setLoading] = useState(true)
  const [totals, setTotals] = useState({
    pending: 0,
    paid: 0,
    overdue: 0
  })

  useEffect(() => {
    loadBillingData()
  }, [token]) // eslint-disable-line react-hooks/exhaustive-deps

  const loadBillingData = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/billing', {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      if (response.ok) {
        const data = await response.json()
        setBills(data.bills || [])
        setTotals(data.totals || { pending: 0, paid: 0, overdue: 0 })
      }
    } catch (err) {
      console.error('Error loading billing data:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <DashboardLayout activeTab="billing" userRole={user?.role || 'clinic'}>
      <main className="main-content">
        <h1>Billing</h1>
        {loading ? (
          <p>Loading billing data...</p>
        ) : (
          <>
            <div className="billing-summary">
              <div className="summary-card">
                <h3>Pending</h3>
                <p className="amount">${totals.pending.toFixed(2)}</p>
              </div>
              <div className="summary-card">
                <h3>Paid</h3>
                <p className="amount">${totals.paid.toFixed(2)}</p>
              </div>
              <div className="summary-card">
                <h3>Overdue</h3>
                <p className="amount">${totals.overdue.toFixed(2)}</p>
              </div>
            </div>

            <div className="billing-table">
              <h2>Invoices</h2>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Invoice #</th>
                    <th>Patient</th>
                    <th>Amount</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {bills.length > 0 ? (
                    bills.map(bill => (
                      <tr key={bill.id}>
                        <td>{bill.invoiceNumber}</td>
                        <td>{bill.patientName}</td>
                        <td>${bill.amount.toFixed(2)}</td>
                        <td>{new Date(bill.date).toLocaleDateString()}</td>
                        <td><span className={`status ${bill.status}`}>{bill.status}</span></td>
                        <td>
                          <button className="action-btn">View</button>
                          <button className="action-btn">Send</button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr><td colSpan="6">No bills found</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}
      </main>
    </DashboardLayout>
  )
}
