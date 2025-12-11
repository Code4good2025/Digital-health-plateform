import React from 'react'

function PatientRecordsTable({ records = [] }) {
  // Use provided records or default mock data
  const displayRecords = records.length > 0 ? records : [
    { id: 1, name: 'Akhara Sesay', age: 34, diagnosis: 'Hypertension', date: '2025-12-05', status: 'Completed' },
    { id: 2, name: 'Fatima Diallo', age: 28, diagnosis: 'Malaria', date: '2025-12-05', status: 'Pending' },
    { id: 3, name: 'Mohamed Jallow', age: 45, diagnosis: 'Diabetes', date: '2025-12-04', status: 'Completed' },
    { id: 4, name: 'Isata Kamara', age: 22, diagnosis: 'Flu', date: '2025-12-04', status: 'Completed' },
    { id: 5, name: 'Kofi Bangura', age: 56, diagnosis: 'Back Pain', date: '2025-12-03', status: 'Completed' }
  ]

  return (
    <div className="table-card">
      <h3>Recent Patient Records</h3>
      <table className="data-table">
        <thead>
          <tr>
            <th>Patient Name</th>
            <th>Age</th>
            <th>Diagnosis</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {displayRecords.map(r => (
            <tr key={r.id}>
              <td>{r.name}</td>
              <td>{r.age}</td>
              <td>{r.diagnosis}</td>
              <td>{r.date}</td>
              <td><span className={`badge ${r.status.toLowerCase()}`}>{r.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default React.memo(PatientRecordsTable)
