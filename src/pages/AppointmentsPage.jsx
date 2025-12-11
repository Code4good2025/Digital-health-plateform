import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/useAuth'
import DashboardLayout from '../components/DashboardLayout'
import { useLanguage } from '../context/useLanguage'
import '../styles/Dashboard.css'

export default function AppointmentsPage() {
  const { user, token } = useAuth()
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [clinics, setClinics] = useState([])
  const [doctors, setDoctors] = useState([])
  const [showBooking, setShowBooking] = useState(false)
  const [bookingLoading, setBookingLoading] = useState(false)
  const [selectedClinic, setSelectedClinic] = useState('')
  const [selectedDoctor, setSelectedDoctor] = useState('')
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [rescheduleFor, setRescheduleFor] = useState(null)

  const language = useLanguage()
  const t = language?.t || (k => k)

  const loadAppointments = async () => {
    try {
      setLoading(true)
      const url = `/api/appointments?patientId=${encodeURIComponent(user?.id || '')}`
      const response = await fetch(url, {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      if (response.ok) {
        const data = await response.json()
        // backend returns { ok: true, appts: [] }
        setAppointments(data.appts || [])
      }
    } catch (err) {
      console.error('Error loading appointments:', err)
    } finally {
      setLoading(false)
    }
  }

  const loadClinics = async () => {
    try {
      const res = await fetch('/api/clinics')
      if (res.ok) {
        const data = await res.json()
        setClinics(data)
      }
    } catch (e) {
      console.error('Error loading clinics', e)
    }
  }

  const loadDoctors = async (clinicId) => {
    if (!clinicId) return setDoctors([])
    try {
      const res = await fetch(`/api/clinics/${clinicId}/doctors`)
      if (res.ok) {
        const data = await res.json()
        setDoctors(data)
      }
    } catch (e) {
      console.error('Error loading doctors', e)
    }
  }

  useEffect(() => {
    if (!user?.id || !token) return
    loadAppointments()
    loadClinics()
  }, [token, user?.id]) // eslint-disable-line react-hooks/exhaustive-deps

  const openBooking = (forReschedule = null) => {
    setRescheduleFor(forReschedule)
    if (forReschedule) {
      setSelectedClinic(forReschedule.clinicId || '')
      setSelectedDoctor(forReschedule.doctorId || '')
      setSelectedDate(forReschedule.date ? forReschedule.date.split('T')[0] : '')
      setSelectedTime(forReschedule.time || '')
      loadDoctors(forReschedule.clinicId)
    }
    setShowBooking(true)
  }

  const closeBooking = () => {
    setShowBooking(false)
    setRescheduleFor(null)
    setSelectedClinic('')
    setSelectedDoctor('')
    setSelectedDate('')
    setSelectedTime('')
  }

  const handleClinicChange = (e) => {
    const id = e.target.value
    setSelectedClinic(id)
    setSelectedDoctor('')
    loadDoctors(id)
  }

  const handleBook = async () => {
    if (!selectedClinic || !selectedDoctor || !selectedDate || !selectedTime) return alert(t('fill_form'))
    setBookingLoading(true)
    try {
      const payload = {
        clinicId: selectedClinic,
        doctorId: selectedDoctor,
        date: selectedDate,
        time: selectedTime
      }
      let res
      if (rescheduleFor) {
        res = await fetch(`/api/appointments/${rescheduleFor.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
          body: JSON.stringify(payload)
        })
      } else {
        res = await fetch('/api/appointments', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
          body: JSON.stringify(payload)
        })
      }
      if (res.ok) {
        await loadAppointments()
        closeBooking()
        alert(rescheduleFor ? t('reschedule_success') : t('book_success'))
      } else {
        const err = await res.text()
        console.error('Booking failed', err)
        alert(t('action_failed'))
      }
    } catch (e) {
      console.error('Booking error', e)
      alert(t('action_failed'))
    } finally {
      setBookingLoading(false)
    }
  }

  const handleCancel = async (id) => {
    if (!confirm(t('confirm_cancel'))) return
    try {
      const res = await fetch(`/api/appointments/${id}`, { method: 'DELETE', headers: { 'Authorization': `Bearer ${token}` } })
      if (res.ok) {
        await loadAppointments()
        alert(t('cancel_success'))
      }
    } catch (e) {
      console.error('Cancel error', e)
      alert(t('action_failed'))
    }
  }

  const handleCheckIn = async (id) => {
    try {
      const res = await fetch(`/api/appointments/${id}/checkin`, { method: 'POST', headers: { 'Authorization': `Bearer ${token}` } })
      if (res.ok) {
        await loadAppointments()
        alert(t('checkin_success'))
      }
    } catch (e) {
      console.error('Check-in error', e)
      alert(t('action_failed'))
    }
  }

  const sendReminder = async (id) => {
    try {
      const res = await fetch(`/api/appointments/${id}/remind`, { method: 'POST', headers: { 'Authorization': `Bearer ${token}` } })
      if (res.ok) alert(t('reminder_sent'))
    } catch (e) {
      console.error('Reminder error', e)
      alert(t('action_failed'))
    }
  }

  return (
    <DashboardLayout activeTab="appointments" userRole={user?.role || 'patient'}>
      <div className="dashboard-content">
          <div className="page-header">
            <h1>{t('appointments_title')}</h1>
            <div style={{display:'flex', gap:10}}>
              <button className="btn btn-primary btn-large" onClick={() => openBooking(null)}>{t('book_appointment')}</button>
            </div>
          </div>

          {showBooking && (
            <div className="booking-form-container">
              <div className="booking-form-overlay" onClick={closeBooking}></div>
              <div className="booking-form-modal">
                <div className="booking-form-header">
                  <h2>{rescheduleFor ? t('reschedule') : t('book_appointment')}</h2>
                  <button className="close-btn" onClick={closeBooking}>✕</button>
                </div>
                <form className="booking-form" onSubmit={(e) => { e.preventDefault(); handleBook(); }}>
                  <div className="form-group">
                    <label htmlFor="clinic">{t('select_clinic')} <span className="required">*</span></label>
                    <select 
                      id="clinic"
                      value={selectedClinic} 
                      onChange={handleClinicChange} 
                      className="form-control"
                      required
                    >
                      <option value="">Choose a clinic...</option>
                      {clinics.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="doctor">{t('select_doctor')} <span className="required">*</span></label>
                    <select 
                      id="doctor"
                      value={selectedDoctor} 
                      onChange={e => setSelectedDoctor(e.target.value)} 
                      className="form-control"
                      disabled={!selectedClinic}
                      required
                    >
                      <option value="">Choose a doctor...</option>
                      {doctors.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                    </select>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="date">{t('select_date')} <span className="required">*</span></label>
                      <input 
                        id="date"
                        type="date" 
                        value={selectedDate} 
                        onChange={e => setSelectedDate(e.target.value)}
                        className="form-control"
                        min={new Date().toISOString().split('T')[0]}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="time">{t('select_time')} <span className="required">*</span></label>
                      <input 
                        id="time"
                        type="time" 
                        value={selectedTime} 
                        onChange={e => setSelectedTime(e.target.value)}
                        className="form-control"
                        required
                      />
                    </div>
                  </div>

                  <div className="form-actions">
                    <button 
                      type="submit"
                      className="btn btn-primary btn-large" 
                      disabled={bookingLoading || !selectedClinic || !selectedDoctor || !selectedDate || !selectedTime}
                    >
                      {bookingLoading ? (t('processing') || 'Processing...') : (rescheduleFor ? t('reschedule') : t('book'))}
                    </button>
                    <button 
                      type="button"
                      className="btn btn-secondary btn-large" 
                      onClick={closeBooking}
                    >
                      {t('cancel')}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {loading ? (
            <p>{t('loading_appointments')}</p>
          ) : appointments.length > 0 ? (
            <div className="appointments-list">
              {appointments.map(apt => (
                <div key={apt.id} className="appointment-card">
                  <div className="appointment-card-header">
                    <div>
                      <h3>{apt.clinicName}</h3>
                      <div className="appointment-datetime">
                        📅 {new Date(apt.date).toLocaleDateString()} • 🕐 {apt.time}
                      </div>
                    </div>
                    <div className={`appointment-status status-${apt.status}`}>
                      {apt.status === 'approved' ? t('status_approved') : apt.status === 'completed' ? t('status_completed') : t('status_pending')}
                    </div>
                  </div>

                  {apt.clinicAddress && (
                    <div className="appointment-location">
                      📍 <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(apt.clinicAddress)}`} target="_blank" rel="noreferrer">
                        {apt.clinicAddress}
                      </a>
                    </div>
                  )}

                  {apt.notes && <p className="appointment-notes"><strong>Notes:</strong> {apt.notes}</p>}

                  <div className="appointment-actions">
                    <button className="btn btn-primary btn-sm" onClick={() => handleCheckIn(apt.id)} title="Check in to appointment">
                      ✓ {t('check_in')}
                    </button>
                    <button className="btn btn-secondary btn-sm" onClick={() => openBooking(apt)}>
                      🔄 {t('reschedule')}
                    </button>
                    <button className="btn btn-outline btn-sm" onClick={() => sendReminder(apt.id)}>
                      📱 {t('send_sms')}
                    </button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleCancel(apt.id)}>
                      ✕ {t('cancel')}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="no-appointments-message">{t('no_appointments')}</p>
          )}
      </div>
    </DashboardLayout>
  )
}
