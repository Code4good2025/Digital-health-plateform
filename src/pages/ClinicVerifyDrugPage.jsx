import React, { useState } from 'react'
import ClinicSidebar from '../components/ClinicSidebar'
import '../styles/Dashboard.css'
import '../styles/ClinicDashboard.css'

export default function ClinicVerifyDrugPage() {
  const [drugCode, setDrugCode] = useState('')
  const [verificationResult, setVerificationResult] = useState(null)
  const [hasVerified, setHasVerified] = useState(false)

  const drugDatabase = {
    'DRUG001': { name: 'Aspirin 500mg', manufacturer: 'Pharma Inc', expiry: '2026-12-31', status: 'Valid', batch: 'B-2024-001' },
    'DRUG002': { name: 'Paracetamol 1000mg', manufacturer: 'MediCare Ltd', expiry: '2025-06-30', status: 'Valid', batch: 'B-2024-002' },
    'DRUG003': { name: 'Amoxicillin 250mg', manufacturer: 'Antibiotic Co', expiry: '2024-12-15', status: 'Expired', batch: 'B-2023-001' },
    'DRUG004': { name: 'Metformin 500mg', manufacturer: 'Diabetes Care', expiry: '2025-09-15', status: 'Valid', batch: 'B-2024-003' }
  }

  const handleVerify = (e) => {
    e.preventDefault()
    setHasVerified(true)
    const result = drugDatabase[drugCode.toUpperCase()]
    if (result) {
      setVerificationResult({ found: true, data: result, code: drugCode.toUpperCase() })
    } else {
      setVerificationResult({ found: false, code: drugCode.toUpperCase() })
    }
  }

  const getStatusColor = (status) => {
    return status === 'Valid' ? '#10b981' : '#ef4444'
  }

  return (
    <div className="clinic-dashboard-layout">
      <ClinicSidebar />
      <div className="clinic-main-content">
        <div className="clinic-header">
          <h1>✅ Verify Drug</h1>
          <p className="clinic-header-subtitle">Verify drug authenticity and check expiry dates</p>
        </div>

        {/* Verification Form */}
        <div className="clinic-section">
          <h2>Drug Verification</h2>
          <form onSubmit={handleVerify} style={{marginTop: '15px'}}>
            <div className="clinic-form-group" style={{marginBottom: '15px'}}>
              <label>Drug Code / Batch Number</label>
              <div style={{display: 'flex', gap: '10px'}}>
                <input
                  type="text"
                  value={drugCode}
                  onChange={(e) => setDrugCode(e.target.value)}
                  placeholder="Enter drug code (e.g., DRUG001)"
                  className="clinic-input"
                  style={{flex: 1}}
                />
                <button type="submit" className="clinic-btn clinic-btn-primary">
                  ✅ Verify
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Verification Result */}
        {hasVerified && (
          <div className="clinic-section">
            <h2>Verification Result</h2>
            {verificationResult?.found ? (
              <div style={{background: '#f0fdf4', border: '2px solid #10b981', borderRadius: '8px', padding: '20px', marginTop: '15px'}}>
                <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px'}}>
                  <div>
                    <p style={{color: '#64748b', fontSize: '12px', fontWeight: '600', marginBottom: '4px'}}>DRUG CODE</p>
                    <p style={{fontSize: '16px', fontWeight: '600'}}>{verificationResult.code}</p>
                  </div>
                  <div>
                    <p style={{color: '#64748b', fontSize: '12px', fontWeight: '600', marginBottom: '4px'}}>DRUG NAME</p>
                    <p style={{fontSize: '16px', fontWeight: '600'}}>{verificationResult.data.name}</p>
                  </div>
                  <div>
                    <p style={{color: '#64748b', fontSize: '12px', fontWeight: '600', marginBottom: '4px'}}>MANUFACTURER</p>
                    <p style={{fontSize: '16px', fontWeight: '600'}}>{verificationResult.data.manufacturer}</p>
                  </div>
                  <div>
                    <p style={{color: '#64748b', fontSize: '12px', fontWeight: '600', marginBottom: '4px'}}>BATCH NUMBER</p>
                    <p style={{fontSize: '16px', fontWeight: '600'}}>{verificationResult.data.batch}</p>
                  </div>
                  <div>
                    <p style={{color: '#64748b', fontSize: '12px', fontWeight: '600', marginBottom: '4px'}}>EXPIRY DATE</p>
                    <p style={{fontSize: '16px', fontWeight: '600'}}>{verificationResult.data.expiry}</p>
                  </div>
                  <div>
                    <p style={{color: '#64748b', fontSize: '12px', fontWeight: '600', marginBottom: '4px'}}>STATUS</p>
                    <span className="status-badge" style={{background: getStatusColor(verificationResult.data.status), color: 'white', padding: '6px 12px', borderRadius: '4px', display: 'inline-block'}}>
                      {verificationResult.data.status}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div style={{background: '#fef2f2', border: '2px solid #ef4444', borderRadius: '8px', padding: '20px', marginTop: '15px', textAlign: 'center'}}>
                <p style={{color: '#dc2626', fontSize: '16px', fontWeight: '600'}}>❌ Drug Not Found</p>
                <p style={{color: '#991b1b', marginTop: '8px'}}>Code "{drugCode}" does not exist in the database. Please verify the code and try again.</p>
              </div>
            )}
          </div>
        )}

        {/* Sample Codes */}
        {!hasVerified && (
          <div className="clinic-section">
            <h2>Try Sample Codes</h2>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '12px', marginTop: '15px'}}>
              {Object.keys(drugDatabase).map(code => (
                <button 
                  key={code}
                  onClick={() => {setDrugCode(code); handleVerify({preventDefault: () => {}})}}
                  className="clinic-btn clinic-btn-secondary"
                >
                  💊 {code}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
