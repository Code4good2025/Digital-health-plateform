import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/useAuth'
import DashboardLayout from '../components/DashboardLayout'
import TelemedicineStats from '../components/TelemedicineStats'
import { useLanguage } from '../context/useLanguage'
import '../styles/Dashboard.css'

export default function TelemedicinePage() {
  const { user, token } = useAuth()
  const [consultations, setConsultations] = useState([])
  const [loading, setLoading] = useState(true)

  const language = useLanguage()
  const t = language?.t || (k => k)

  useEffect(() => {
    if (!user?.id || !token) return
    loadConsultations()
  }, [token, user?.id]) // eslint-disable-line react-hooks/exhaustive-deps

  const loadConsultations = async () => {
    try {
      setLoading(true)
      const url = `/api/telecons/patient/${encodeURIComponent(user?.id || '')}`
      const response = await fetch(url, {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      if (response.ok) {
        const data = await response.json()
        // backend returns { ok: true, sessions: [] }
        setConsultations(data.sessions || [])
      }
    } catch (err) {
      console.error('Error loading consultations:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <DashboardLayout activeTab="telemedicine" userRole={user?.role || 'patient'}>
      <div className="dashboard-content">
          <div className="page-header">
            <h1>{t('telemedicine_title')}</h1>
            <div style={{display:'flex', gap:10}}>
              <button className="btn btn-primary btn-large">{t('start_video')}</button>
              <button className="btn btn-secondary btn-large">{t('start_audio')}</button>
            </div>
          </div>
          {loading ? (
            <p>{t('loading_appointments')}</p>
          ) : (
            <>
              <TelemedicineStats consultations={consultations} />
              <div className="consultations-list">
                {consultations.length > 0 ? (
                  consultations.map(consult => (
                    <div key={consult.id} className="card-item">
                      <div style={{display:'flex', justifyContent:'space-between'}}>
                        <div>
                          <div style={{fontWeight:700}}>{consult.providerName}</div>
                          <div style={{color:'#666', fontSize:14}}>{new Date(consult.date).toLocaleDateString()} | {consult.time}</div>
                        </div>
                        <div style={{textAlign:'right'}}>
                          <div style={{marginBottom:8}}><strong>{consult.status}</strong></div>
                          <div style={{display:'flex', gap:8, justifyContent:'flex-end'}}>
                            <button className="btn btn-primary">{t('chat')}</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p>No consultations available.</p>
                )}
              </div>
            </>
          )}
      </div>
    </DashboardLayout>
  )
}
