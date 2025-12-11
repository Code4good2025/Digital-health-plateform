import React from 'react'

export default function DrugAnalytics() {
  const data = {
    totalScanned: 1205,
    verified: 1180,
    counterfeit: 5,
    inconclusive: 20,
    verificationRate: '98%'
  }

  const top5 = [
    { name: 'Paracetamol', scans: 245, verified: '100%' },
    { name: 'Amoxicillin', scans: 210, verified: '98%' },
    { name: 'Chloroquine', scans: 189, verified: '95%' },
    { name: 'Quinine', scans: 156, verified: '99%' },
    { name: 'Metformin', scans: 128, verified: '100%' }
  ]

  return (
    <div className="chart-card">
      <h3>Drug Verification Analytics</h3>
      <div className="analytics-summary">
        <div className="summary-item">
          <span>Total Scanned</span>
          <span className="summary-value">{data.totalScanned}</span>
        </div>
        <div className="summary-item">
          <span>Verified ✓</span>
          <span className="summary-value" style={{ color: '#27ae60' }}>{data.verified}</span>
        </div>
        <div className="summary-item">
          <span>Counterfeit ✗</span>
          <span className="summary-value" style={{ color: '#e74c3c' }}>{data.counterfeit}</span>
        </div>
        <div className="summary-item">
          <span>Verification Rate</span>
          <span className="summary-value">{data.verificationRate}</span>
        </div>
      </div>
      <p style={{ marginTop: '10px', fontSize: '12px' }}>Top verified drugs: {top5.map(d => d.name).join(', ')}</p>
    </div>
  )
}
