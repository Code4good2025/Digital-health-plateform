import React from 'react'

function KpiCards({ data }) {
  // Handle health metrics format (patient dashboard)
  if (data && data.weight) {
    return (
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-icon">⚖️</div>
          <div className="kpi-label">Weight</div>
          <div className="kpi-value">{data.weight.value} <span className="unit">{data.weight.unit}</span></div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon">❤️</div>
          <div className="kpi-label">Blood Pressure</div>
          <div className="kpi-value">{data.bloodPressure.value} <span className="unit">{data.bloodPressure.unit}</span></div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon">🩸</div>
          <div className="kpi-label">Glucose</div>
          <div className="kpi-value">{data.glucose.value} <span className="unit">{data.glucose.unit}</span></div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon">💓</div>
          <div className="kpi-label">Pulse</div>
          <div className="kpi-value">{data.pulse.value} <span className="unit">{data.pulse.unit}</span></div>
        </div>
      </div>
    )
  }

  // Handle clinic/stats format
  return (
    <div className="kpi-grid">
      <div className="kpi-card">
        <div className="kpi-icon">👥</div>
        <div className="kpi-label">Total Patients</div>
        <div className="kpi-value">{data?.totalPatients || 0}</div>
      </div>
      <div className="kpi-card">
        <div className="kpi-icon">📅</div>
        <div className="kpi-label">Today Appointments</div>
        <div className="kpi-value">{data?.todayAppointments || 0}</div>
      </div>
      <div className="kpi-card">
        <div className="kpi-icon">📹</div>
        <div className="kpi-label">Telemedicine Sessions</div>
        <div className="kpi-value">{data?.telemedicineSessions || 0}</div>
      </div>
      <div className="kpi-card">
        <div className="kpi-icon">👔</div>
        <div className="kpi-label">Staff Count</div>
        <div className="kpi-value">{data?.staffCount || 0}</div>
      </div>
    </div>
  )
}

export default React.memo(KpiCards)
