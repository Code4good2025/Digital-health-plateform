import React, { useState } from 'react'
import ClinicSidebar from '../components/ClinicSidebar'
import '../styles/Dashboard.css'
import '../styles/ClinicDashboard.css'

export default function ClinicSearchPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [hasSearched, setHasSearched] = useState(false)

  const allRecords = [
    { id: 1, name: 'John Doe', type: 'Patient', status: 'Active', date: '2024-01-15' },
    { id: 2, name: 'Jane Mwangi', type: 'Patient', status: 'Active', date: '2024-01-14' },
    { id: 3, name: 'Amara Sesay', type: 'Patient', status: 'Inactive', date: '2024-01-13' },
    { id: 4, name: 'Mohamed Bangura', type: 'Appointment', status: 'Scheduled', date: '2024-01-16' },
    { id: 5, name: 'Fatima Koroma', type: 'Record', status: 'Archived', date: '2024-01-12' }
  ]

  const handleSearch = (e) => {
    e.preventDefault()
    setHasSearched(true)
    if (searchQuery.trim()) {
      const results = allRecords.filter(record =>
        record.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
      setSearchResults(results)
    } else {
      setSearchResults([])
    }
  }

  return (
    <div className="clinic-dashboard-layout">
      <ClinicSidebar />
      <div className="clinic-main-content">
        <div className="clinic-header">
          <h1>🔍 Search Records</h1>
          <p className="clinic-header-subtitle">Search for patients, appointments, and medical records</p>
        </div>

        {/* Search Form */}
        <div className="clinic-section">
          <h2>Search Database</h2>
          <form onSubmit={handleSearch} style={{marginTop: '15px'}}>
            <div className="clinic-form-group" style={{marginBottom: '15px'}}>
              <label>Search Query</label>
              <div style={{display: 'flex', gap: '10px'}}>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Enter patient name, ID, or record number..."
                  className="clinic-input"
                  style={{flex: 1}}
                />
                <button type="submit" className="clinic-btn clinic-btn-primary">
                  🔍 Search
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Search Results */}
        {hasSearched && (
          <div className="clinic-section">
            <h2>Search Results ({searchResults.length})</h2>
            {searchResults.length > 0 ? (
              <table className="clinic-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Type</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {searchResults.map(record => (
                    <tr key={record.id}>
                      <td>{record.name}</td>
                      <td>{record.type}</td>
                      <td><span className="status-badge" style={{background: '#10b981', color: 'white', padding: '4px 8px', borderRadius: '4px'}}>{record.status}</span></td>
                      <td>{record.date}</td>
                      <td>
                        <button className="clinic-btn-sm clinic-btn-primary">View</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div style={{padding: '30px', textAlign: 'center', background: '#f8fafc', borderRadius: '8px'}}>
                <p style={{color: '#64748b', fontSize: '16px'}}>No records found matching "{searchQuery}"</p>
              </div>
            )}
          </div>
        )}

        {/* Recent Searches */}
        {!hasSearched && (
          <div className="clinic-section">
            <h2>Popular Searches</h2>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '12px', marginTop: '15px'}}>
              <button onClick={() => {setSearchQuery('John'); setHasSearched(true); setSearchResults(allRecords.filter(r => r.name.includes('John')))}} className="clinic-btn clinic-btn-secondary">
                👤 John Doe
              </button>
              <button onClick={() => {setSearchQuery('Jane'); setHasSearched(true); setSearchResults(allRecords.filter(r => r.name.includes('Jane')))}} className="clinic-btn clinic-btn-secondary">
                👤 Jane Mwangi
              </button>
              <button onClick={() => {setSearchQuery('Amara'); setHasSearched(true); setSearchResults(allRecords.filter(r => r.name.includes('Amara')))}} className="clinic-btn clinic-btn-secondary">
                👤 Amara Sesay
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
