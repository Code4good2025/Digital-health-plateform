import React from 'react'

function AppointmentChart() {
  // Mock data: appointments trend over last 7 days
  const data = [
    { day: 'Mon', booked: 12, confirmed: 10, cancelled: 2 },
    { day: 'Tue', booked: 14, confirmed: 12, cancelled: 1 },
    { day: 'Wed', booked: 18, confirmed: 15, cancelled: 3 },
    { day: 'Thu', booked: 15, confirmed: 13, cancelled: 2 },
    { day: 'Fri', booked: 16, confirmed: 14, cancelled: 1 },
    { day: 'Sat', booked: 8, confirmed: 7, cancelled: 1 },
    { day: 'Sun', booked: 5, confirmed: 4, cancelled: 0 }
  ]

  return (
    <div className="chart-card">
      <h3>Appointment Trends (7 days)</h3>
      <div className="chart-placeholder">
        <p>📊 Line Chart: Appointments over time</p>
        <div className="mini-chart">
          {data.map((d, i) => (
            <div key={i} className="bar-item">
              <div className="bar-value" style={{ height: `${(d.booked / 20) * 100}%` }}>
                {d.booked}
              </div>
              <small>{d.day}</small>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default React.memo(AppointmentChart)
