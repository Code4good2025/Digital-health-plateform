import React from 'react'

export default function DrugInventory() {
  const drugs = [
    { id: 1, name: 'Paracetamol 500mg', batch: 'PCM-2025-001', expiry: '2026-05-15', verified: 120, status: 'In Stock' },
    { id: 2, name: 'Amoxicillin 250mg', batch: 'AMX-2025-002', expiry: '2026-03-20', verified: 45, status: 'Low Stock' },
    { id: 3, name: 'Chloroquine 500mg', batch: 'CHL-2025-001', expiry: '2025-12-10', verified: 8, status: 'Expiring Soon' },
    { id: 4, name: 'Quinine 600mg', batch: 'QUN-2024-999', expiry: '2025-11-30', verified: 0, status: 'Expired' }
  ]

  return (
    <div className="table-card">
      <h3>Drug Inventory & QR Verification</h3>
      <table className="data-table">
        <thead>
          <tr>
            <th>Drug Name</th>
            <th>Batch #</th>
            <th>Expiry</th>
            <th>Verified</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {drugs.map(d => (
            <tr key={d.id}>
              <td>{d.name}</td>
              <td>{d.batch}</td>
              <td>{d.expiry}</td>
              <td>{d.verified}</td>
              <td><span className={`badge ${d.status.replace(/\s+/g, '-').toLowerCase()}`}>{d.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
