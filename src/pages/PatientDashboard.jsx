import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/useAuth'
import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../components/DashboardLayout'
import KpiCards from '../components/KpiCards'
import PatientRecordsTable from '../components/PatientRecordsTable'
import AppointmentMetrics from '../components/AppointmentMetrics'
import TelemedicineStats from '../components/TelemedicineStats'
import '../styles/Dashboard.css'

export default function PatientDashboard() {
  const { user, token, logout } = useAuth()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('overview')
  const [_loading, setLoading] = useState(false)
  const [dashboardData, setDashboardData] = useState({
    appointments: [],
    medicalRecords: [],
    telemedicineConsults: [],
    healthMetrics: {
      weight: { value: 70, unit: 'kg', lastUpdate: new Date().toISOString() },
      bloodPressure: { value: '120/80', unit: 'mmHg', lastUpdate: new Date().toISOString() },
      glucose: { value: 95, unit: 'mg/dL', lastUpdate: new Date().toISOString() },
      pulse: { value: 72, unit: 'bpm', lastUpdate: new Date().toISOString() }
    },
    appointmentStats: {
      total: 0,
      upcoming: 0,
      completed: 0,
      cancelled: 0
    },
    telemedicineStats: {
      total: 0,
      completed: 0,
      pending: 0
    }
  })

  useEffect(() => {
    if (!user) {
      navigate('/login/patient')
      return
    }

    // Load dashboard data
    loadDashboardData()
  }, [user, token, navigate])

  const loadDashboardData = async () => {
    setLoading(true)
    try {
      // Simulated data - in production, fetch from API
      const mockData = {
        appointments: [
          {
            id: 1,
            clinicName: 'Hope Clinic',
            doctor: 'Dr. Emmanuel Conteh',
            date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            time: '10:00 AM',
            reason: 'General Check-up',
            status: 'scheduled'
          },
          {
            id: 2,
            clinicName: 'City Medical Center',
            doctor: 'Dr. Aminata Bangura',
            date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            time: '2:30 PM',
            reason: 'Follow-up Visit',
            status: 'scheduled'
          },
          {
            id: 3,
            clinicName: 'Hope Clinic',
            doctor: 'Dr. Emmanuel Conteh',
            date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            time: '9:00 AM',
            reason: 'Consultation',
            status: 'completed'
          }
        ],
        medicalRecords: [
          {
            id: 1,
            date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            type: 'Lab Results',
            clinic: 'Hope Clinic',
            doctor: 'Dr. Emmanuel Conteh',
            description: 'Blood test - Normal'
          },
          {
            id: 2,
            date: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            type: 'Prescription',
            clinic: 'City Medical Center',
            doctor: 'Dr. Aminata Bangura',
            description: 'Hypertension medication'
          },
          {
            id: 3,
            date: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            type: 'Diagnosis',
            clinic: 'Hope Clinic',
            doctor: 'Dr. Emmanuel Conteh',
            description: 'Seasonal Allergies'
          }
        ],
        telemedicineConsults: [
          {
            id: 1,
            doctor: 'Dr. Emmanuel Conteh',
            date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            time: '3:00 PM',
            status: 'scheduled'
          },
          {
            id: 2,
            doctor: 'Dr. Aminata Bangura',
            date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            time: '11:00 AM',
            status: 'completed'
          }
        ]
      }

      setDashboardData(prev => ({
        ...prev,
        appointments: mockData.appointments,
        medicalRecords: mockData.medicalRecords,
        telemedicineConsults: mockData.telemedicineConsults,
        appointmentStats: {
          total: mockData.appointments.length,
          upcoming: mockData.appointments.filter(a => a.status === 'scheduled').length,
          completed: mockData.appointments.filter(a => a.status === 'completed').length,
          cancelled: mockData.appointments.filter(a => a.status === 'cancelled').length
        },
        telemedicineStats: {
          total: mockData.telemedicineConsults.length,
          completed: mockData.telemedicineConsults.filter(c => c.status === 'completed').length,
          pending: mockData.telemedicineConsults.filter(c => c.status === 'scheduled').length
        }
      }))
    } catch (err) {
      console.error('Error loading dashboard data:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/login/patient')
  }

  const handleBookAppointment = () => {
    // TODO: Open appointment booking modal
    alert('Appointment booking feature coming soon')
  }

  const handleStartTelemed = () => {
    // TODO: Start telemedicine consultation
    alert('Telemedicine feature coming soon')
  }

  return (
    <DashboardLayout activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} title="Patient Portal" userRole="patient">
      <div className="dashboard-content">
          {/* Welcome Section */}
          <section className="welcome-section">
            <div className="welcome-card">
              <h2>Welcome back, {user?.name || 'Patient'}!</h2>
              <p>Manage your health and appointments in one place</p>
              <div className="welcome-actions">
                <button className="btn btn-primary" onClick={handleBookAppointment}>
                  📅 Book Appointment
                </button>
                <button className="btn btn-secondary" onClick={handleStartTelemed}>
                  💻 Telemedicine
                </button>
              </div>
            </div>
          </section>

          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <>
              {/* KPI Cards */}
              <section className="kpi-section">
                <h3>Health Overview</h3>
                <KpiCards data={dashboardData.healthMetrics} />
              </section>

              {/* Quick Stats */}
              <section className="quick-stats">
                <div className="stat-card">
                  <div className="stat-icon">📋</div>
                  <div className="stat-info">
                    <h4>Upcoming Appointments</h4>
                    <p className="stat-value">{dashboardData.appointmentStats.upcoming}</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">✅</div>
                  <div className="stat-info">
                    <h4>Completed Visits</h4>
                    <p className="stat-value">{dashboardData.appointmentStats.completed}</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">💬</div>
                  <div className="stat-info">
                    <h4>Telemedicine Sessions</h4>
                    <p className="stat-value">{dashboardData.telemedicineStats.total}</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">📄</div>
                  <div className="stat-info">
                    <h4>Medical Records</h4>
                    <p className="stat-value">{dashboardData.medicalRecords.length}</p>
                  </div>
                </div>
              </section>

              {/* Appointment Metrics */}
              <section className="metrics-section">
                <AppointmentMetrics data={dashboardData.appointments} />
              </section>

              {/* Telemedicine Stats */}
              <section className="telemedicine-section">
                <TelemedicineStats data={dashboardData.telemedicineConsults} />
              </section>
            </>
          )}

          {/* Appointments Tab */}
          {activeTab === 'appointments' && (
            <section className="appointments-section">
              <div className="section-header">
                <h3>My Appointments</h3>
                <button className="btn btn-primary btn-small" onClick={handleBookAppointment}>
                  + Book New
                </button>
              </div>

              {dashboardData.appointments.length > 0 ? (
                <div className="appointments-list">
                  {dashboardData.appointments.map(apt => (
                    <div key={apt.id} className={`appointment-card apt-${apt.status}`}>
                      <div className="apt-header">
                        <h4>{apt.clinicName}</h4>
                        <span className={`apt-status apt-${apt.status}`}>{apt.status}</span>
                      </div>
                      <div className="apt-details">
                        <p><strong>Doctor:</strong> {apt.doctor}</p>
                        <p><strong>Date:</strong> {apt.date} at {apt.time}</p>
                        <p><strong>Reason:</strong> {apt.reason}</p>
                      </div>
                      <div className="apt-actions">
                        <button className="btn btn-small btn-secondary">View Details</button>
                        {apt.status === 'scheduled' && (
                          <>
                            <button className="btn btn-small btn-info">Reschedule</button>
                            <button className="btn btn-small btn-danger">Cancel</button>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <p>No appointments scheduled</p>
                  <button className="btn btn-primary" onClick={handleBookAppointment}>
                    Book an appointment
                  </button>
                </div>
              )}
            </section>
          )}

          {/* Medical Records Tab */}
          {activeTab === 'records' && (
            <section className="records-section">
              <div className="section-header">
                <h3>Medical Records</h3>
              </div>
              <PatientRecordsTable data={dashboardData.medicalRecords} />
            </section>
          )}

          {/* Telemedicine Tab */}
          {activeTab === 'telemedicine' && (
            <section className="telemedicine-section">
              <div className="section-header">
                <h3>Telemedicine Consultations</h3>
                <button className="btn btn-primary btn-small" onClick={handleStartTelemed}>
                  + Start Consultation
                </button>
              </div>

              {dashboardData.telemedicineConsults.length > 0 ? (
                <div className="telemedicine-list">
                  {dashboardData.telemedicineConsults.map(consult => (
                    <div key={consult.id} className={`telemedicine-card tm-${consult.status}`}>
                      <div className="tm-header">
                        <h4>{consult.doctor}</h4>
                        <span className={`tm-status tm-${consult.status}`}>{consult.status}</span>
                      </div>
                      <div className="tm-details">
                        <p><strong>Date:</strong> {consult.date}</p>
                        <p><strong>Time:</strong> {consult.time}</p>
                      </div>
                      <div className="tm-actions">
                        {consult.status === 'scheduled' && (
                          <button className="btn btn-small btn-primary">Join Consultation</button>
                        )}
                        {consult.status === 'completed' && (
                          <button className="btn btn-small btn-secondary">View Recording</button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <p>No telemedicine consultations</p>
                  <button className="btn btn-primary" onClick={handleStartTelemed}>
                    Start a consultation
                  </button>
                </div>
              )}
            </section>
          )}

          {/* Health Metrics Tab */}
          {activeTab === 'health' && (
            <section className="health-metrics-section">
              <div className="section-header">
                <h3>Health Metrics</h3>
              </div>

              <div className="metrics-grid">
                <div className="metric-card">
                  <h4>Weight</h4>
                  <div className="metric-value">{dashboardData.healthMetrics.weight.value} {dashboardData.healthMetrics.weight.unit}</div>
                  <p className="metric-date">Last updated: {new Date(dashboardData.healthMetrics.weight.lastUpdate).toLocaleDateString()}</p>
                  <button className="btn btn-small btn-secondary">Update</button>
                </div>

                <div className="metric-card">
                  <h4>Blood Pressure</h4>
                  <div className="metric-value">{dashboardData.healthMetrics.bloodPressure.value}</div>
                  <p className="metric-date">Last updated: {new Date(dashboardData.healthMetrics.bloodPressure.lastUpdate).toLocaleDateString()}</p>
                  <button className="btn btn-small btn-secondary">Update</button>
                </div>

                <div className="metric-card">
                  <h4>Glucose Level</h4>
                  <div className="metric-value">{dashboardData.healthMetrics.glucose.value} {dashboardData.healthMetrics.glucose.unit}</div>
                  <p className="metric-date">Last updated: {new Date(dashboardData.healthMetrics.glucose.lastUpdate).toLocaleDateString()}</p>
                  <button className="btn btn-small btn-secondary">Update</button>
                </div>

                <div className="metric-card">
                  <h4>Pulse</h4>
                  <div className="metric-value">{dashboardData.healthMetrics.pulse.value} {dashboardData.healthMetrics.pulse.unit}</div>
                  <p className="metric-date">Last updated: {new Date(dashboardData.healthMetrics.pulse.lastUpdate).toLocaleDateString()}</p>
                  <button className="btn btn-small btn-secondary">Update</button>
                </div>
              </div>
            </section>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <section className="settings-section">
              <div className="section-header">
                <h3>Settings</h3>
              </div>

              <div className="settings-group">
                <h4>Account Information</h4>
                <div className="setting-item">
                  <label>Name:</label>
                  <p>{user?.name}</p>
                </div>
                <div className="setting-item">
                  <label>Email:</label>
                  <p>{user?.email || 'Not set'}</p>
                </div>
                <div className="setting-item">
                  <label>Phone:</label>
                  <p>{user?.phone || 'Not set'}</p>
                </div>
              </div>

              <div className="settings-group">
                <h4>Preferences</h4>
                <div className="setting-item">
                  <label>
                    <input type="checkbox" defaultChecked /> Receive appointment reminders
                  </label>
                </div>
                <div className="setting-item">
                  <label>
                    <input type="checkbox" defaultChecked /> Receive health alerts
                  </label>
                </div>
                <div className="setting-item">
                  <label>
                    <input type="checkbox" /> Receive marketing emails
                  </label>
                </div>
              </div>

              <div className="settings-group">
                <h4>Danger Zone</h4>
                <button className="btn btn-danger">Change Password</button>
                <button className="btn btn-danger">Delete Account</button>
              </div>
            </section>
          )}
      </div>
    </DashboardLayout>
  )
}
