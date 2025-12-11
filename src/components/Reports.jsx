import React from 'react'

export default function Reports() {
  return (
    <div className="chart-card" style={{ marginTop: '20px' }}>
      <h3>📊 Reports & Export</h3>
      <div className="reports-container">
        <button className="export-btn">📥 Export Patient Data (CSV)</button>
        <button className="export-btn">📥 Export Appointment Report (PDF)</button>
        <button className="export-btn">📥 Export Drug Verification Report (CSV)</button>
        <button className="export-btn">📥 Export Telemedicine Analytics (PDF)</button>
      </div>
      <p style={{ marginTop: '15px', fontSize: '12px', color: '#666' }}>
        Reports generated on-demand and ready for download. Data is anonymized for privacy compliance.
      </p>
    </div>
  )
}
