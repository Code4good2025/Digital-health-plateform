import React, { useState } from 'react'
import ClinicSidebar from '../components/ClinicSidebar'
import '../styles/Dashboard.css'
import '../styles/ClinicDashboard.css'

export default function ClinicUploadResultsPage() {
  const [uploadForm, setUploadForm] = useState({
    testType: '',
    patientName: '',
    resultFile: null,
    notes: ''
  })

  const [uploads, setUploads] = useState([
    { id: 1, testType: 'Blood Work', patient: 'John Doe', date: '2024-01-15', status: 'Processed' },
    { id: 2, testType: 'X-Ray', patient: 'Jane Mwangi', date: '2024-01-14', status: 'Pending' },
    { id: 3, testType: 'ECG', patient: 'Amara Sesay', date: '2024-01-13', status: 'Processed' }
  ])

  const handleFormChange = (e) => {
    const { name, value } = e.target
    setUploadForm(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleFileChange = (e) => {
    setUploadForm(prev => ({
      ...prev,
      resultFile: e.target.files[0]
    }))
  }

  const handleUpload = (e) => {
    e.preventDefault()
    if (uploadForm.testType && uploadForm.patientName && uploadForm.resultFile) {
      const newUpload = {
        id: uploads.length + 1,
        testType: uploadForm.testType,
        patient: uploadForm.patientName,
        date: new Date().toLocaleDateString(),
        status: 'Pending'
      }
      setUploads([newUpload, ...uploads])
      setUploadForm({ testType: '', patientName: '', resultFile: null, notes: '' })
      alert('Results uploaded successfully!')
    } else {
      alert('Please fill all required fields')
    }
  }

  return (
    <div className="clinic-dashboard-layout">
      <ClinicSidebar />
      <div className="clinic-main-content">
        <div className="clinic-header">
          <h1>📤 Upload Results</h1>
          <p className="clinic-header-subtitle">Upload laboratory and diagnostic test results</p>
        </div>

        {/* Upload Form */}
        <div className="clinic-section">
          <h2>Upload Test Results</h2>
          <form onSubmit={handleUpload} style={{marginTop: '15px'}}>
            <div className="clinic-form-grid">
              <div className="clinic-form-group">
                <label>Test Type</label>
                <select
                  name="testType"
                  value={uploadForm.testType}
                  onChange={handleFormChange}
                  className="clinic-input"
                >
                  <option value="">Select Test Type</option>
                  <option value="Blood Work">Blood Work</option>
                  <option value="X-Ray">X-Ray</option>
                  <option value="ECG">ECG</option>
                  <option value="Ultrasound">Ultrasound</option>
                  <option value="CT Scan">CT Scan</option>
                </select>
              </div>
              <div className="clinic-form-group">
                <label>Patient Name</label>
                <input
                  type="text"
                  name="patientName"
                  value={uploadForm.patientName}
                  onChange={handleFormChange}
                  placeholder="Enter patient name"
                  className="clinic-input"
                />
              </div>
            </div>

            <div className="clinic-form-group" style={{marginTop: '15px', marginBottom: '15px'}}>
              <label>Result File</label>
              <input
                type="file"
                onChange={handleFileChange}
                className="clinic-input"
              />
            </div>

            <div className="clinic-form-group" style={{marginBottom: '15px'}}>
              <label>Notes (Optional)</label>
              <textarea
                name="notes"
                value={uploadForm.notes}
                onChange={handleFormChange}
                placeholder="Add any additional notes about the test results..."
                className="clinic-input"
                style={{minHeight: '100px', fontFamily: 'inherit'}}
              />
            </div>

            <button type="submit" className="clinic-btn clinic-btn-primary">
              📤 Upload Results
            </button>
          </form>
        </div>

        {/* Upload History */}
        <div className="clinic-section">
          <h2>Recent Uploads ({uploads.length})</h2>
          <table className="clinic-table">
            <thead>
              <tr>
                <th>Test Type</th>
                <th>Patient Name</th>
                <th>Upload Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {uploads.map(upload => (
                <tr key={upload.id}>
                  <td>{upload.testType}</td>
                  <td>{upload.patient}</td>
                  <td>{upload.date}</td>
                  <td>
                    <span className={`status-badge status-${upload.status.toLowerCase()}`} style={{background: upload.status === 'Processed' ? '#10b981' : '#f59e0b', color: 'white', padding: '4px 8px', borderRadius: '4px'}}>
                      {upload.status}
                    </span>
                  </td>
                  <td>
                    <button className="clinic-btn-sm clinic-btn-primary">View</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Stats */}
        <div className="clinic-stats-grid" style={{marginTop: '20px'}}>
          <div className="clinic-stat-card">
            <div className="stat-icon" style={{background: '#d1fae5'}}>📊</div>
            <div className="stat-content">
              <div className="stat-value">{uploads.length}</div>
              <div className="stat-label">Total Uploads</div>
            </div>
          </div>
          <div className="clinic-stat-card">
            <div className="stat-icon" style={{background: '#fef3c7'}}>⏳</div>
            <div className="stat-content">
              <div className="stat-value">{uploads.filter(u => u.status === 'Pending').length}</div>
              <div className="stat-label">Pending</div>
            </div>
          </div>
          <div className="clinic-stat-card">
            <div className="stat-icon" style={{background: '#dbeafe'}}>✅</div>
            <div className="stat-content">
              <div className="stat-value">{uploads.filter(u => u.status === 'Processed').length}</div>
              <div className="stat-label">Processed</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
