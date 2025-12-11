import React from 'react'

export default function StaffTable() {
  const staff = [
    { id: 1, name: 'Dr. Kabba Sesay', role: 'Doctor', phone: '+232701234567', status: 'Online' },
    { id: 2, name: 'Nurse Kadie Koroma', role: 'Nurse', phone: '+232702345678', status: 'Online' },
    { id: 3, name: 'Pharmacist Abu Bangura', role: 'Pharmacist', phone: '+232703456789', status: 'Offline' },
    { id: 4, name: 'Dr. Amara Kamara', role: 'Doctor', phone: '+232704567890', status: 'Online' },
    { id: 5, name: 'Nurse Fatu Diallo', role: 'Nurse', phone: '+232705678901', status: 'Online' }
  ]

  return (
    <div className="table-card">
      <h3>Staff Management</h3>
      <table className="data-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Role</th>
            <th>Phone</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {staff.map(s => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.role}</td>
              <td>{s.phone}</td>
              <td><span className={`badge ${s.status.toLowerCase()}`}>{s.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
