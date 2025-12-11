import React from 'react'

export default function ClinicsMap() {
  return (
    <div className="chart-card">
      <h3>Clinics Map & Network</h3>
      <div className="map-placeholder">
        <p>🗺️ Interactive Map: Clinic locations across Sierra Leone</p>
        <div style={{ width: '100%', height: '300px', background: '#e0e0e0', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '4px' }}>
          <span style={{ color: '#666' }}>Map visualization would appear here</span>
        </div>
        <p style={{ marginTop: '10px', fontSize: '12px' }}>
          📍 42 clinics • 🏥 12 hospitals • 🏘️ 8 rural health posts
        </p>
      </div>
    </div>
  )
}
