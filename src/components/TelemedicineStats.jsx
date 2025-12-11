import React from 'react'

function TelemedicineStats({ stats = {} }) {
  const weeklyData = [
    { week: 'Week 1', sessions: 34 },
    { week: 'Week 2', sessions: 42 },
    { week: 'Week 3', sessions: 38 },
    { week: 'Week 4', sessions: 48 },
    { week: 'This Week', sessions: 52 }
  ]

  const totalSessions = stats.total || 0
  const completedSessions = stats.completed || 0
  const pendingSessions = stats.pending || 0

  return (
    <div className="chart-card" style={{ marginTop: '20px' }}>
      <h3>Telemedicine Usage Statistics</h3>
      <div className="metrics-grid">
        <div className="metric-box">
          <span className="metric-label">Total Sessions</span>
          <span className="metric-value">{totalSessions}</span>
        </div>
        <div className="metric-box">
          <span className="metric-label">Completed</span>
          <span className="metric-value" style={{ color: '#27ae60' }}>{completedSessions}</span>
        </div>
        <div className="metric-box">
          <span className="metric-label">Pending</span>
          <span className="metric-value" style={{ color: '#f39c12' }}>{pendingSessions}</span>
        </div>
      </div>
      <div className="chart-placeholder" style={{ marginTop: '15px' }}>
        <p>📹 Sessions per week (last 5 weeks)</p>
        <div className="mini-chart">
          {weeklyData.map((d, i) => (
            <div key={i} className="bar-item">
              <div className="bar-value" style={{ height: `${(d.sessions / 60) * 100}%` }}>
                {d.sessions}
              </div>
              <small>{d.week}</small>
            </div>
          ))}
        </div>
        <p style={{ marginTop: '10px', fontSize: '12px' }}>
          📊 Total telemedicine sessions this month: {totalSessions} | Avg duration: 18 min
        </p>
      </div>
    </div>
  )
}

export default React.memo(TelemedicineStats)
