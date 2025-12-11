import React from 'react'

function PatientTrendsChart() {
  const data = [
    { month: 'Aug', registrations: 340, diagnoses: { malaria: 120, hypertension: 85, flu: 45, other: 90 } },
    { month: 'Sep', registrations: 410, diagnoses: { malaria: 150, hypertension: 95, flu: 55, other: 110 } },
    { month: 'Oct', registrations: 480, diagnoses: { malaria: 180, hypertension: 110, flu: 65, other: 125 } },
    { month: 'Nov', registrations: 520, diagnoses: { malaria: 200, hypertension: 125, flu: 75, other: 120 } },
    { month: 'Dec', registrations: 450, diagnoses: { malaria: 170, hypertension: 100, flu: 60, other: 120 } }
  ]

  return (
    <div className="chart-card">
      <h3>Patient Trends & Diagnoses</h3>
      <div className="chart-placeholder">
        <p>📈 New registrations & common diagnoses by month</p>
        <div className="mini-chart">
          {data.map((d, i) => (
            <div key={i} className="bar-item">
              <div className="bar-value" style={{ height: `${(d.registrations / 600) * 100}%` }}>
                {d.registrations}
              </div>
              <small>{d.month}</small>
            </div>
          ))}
        </div>
        <p style={{ marginTop: '10px', fontSize: '12px' }}>
          Top diagnosis: Malaria (avg 160 cases/month)
        </p>
      </div>
    </div>
  )
}

export default React.memo(PatientTrendsChart)
