const express = require('express')
const router = express.Router()
const { nanoid } = require('nanoid')
const db = require('../db')
const { checkUserType } = require('../utils/rbac')

// Get national health analytics
router.get('/analytics', checkUserType('ministry'), (req, res) => {
  const appointments = db.get('appointments').value()
  const patients = db.get('patients').value()
  const labs = db.get('lab_results').value()
  const consultations = db.get('teleConsultations').value()

  const analytics = {
    totalPatients: patients.length,
    totalAppointments: appointments.length,
    completedLabTests: labs.filter(l => l.status === 'completed').length,
    teleMedicineConsultations: consultations.length,
    reportDate: new Date().toISOString()
  }

  res.json({ ok: true, analytics })
})

// Get disease trends
router.get('/disease-trends', checkUserType('ministry'), (req, res) => {
  const records = db.get('patientRecords').value()
  
  const diseaseMap = {}
  records.forEach(record => {
    if (record.diagnosis) {
      diseaseMap[record.diagnosis] = (diseaseMap[record.diagnosis] || 0) + 1
    }
  })

  const trends = Object.entries(diseaseMap).map(([disease, count]) => ({
    disease,
    count,
    percentage: ((count / records.length) * 100).toFixed(2)
  }))

  res.json({ ok: true, trends })
})

// Get clinic performance
router.get('/clinic-performance', checkUserType('ministry', 'super_admin'), (req, res) => {
  const clinics = db.get('clinics').value()
  
  const performance = clinics.map(clinic => {
    const appointments = db.get('appointments').filter({ clinicId: clinic.id }).value()
    const patients = db.get('patients').filter({ clinicId: clinic.id }).value()
    const doctors = db.get('doctors').filter({ clinicId: clinic.id }).value()

    return {
      clinicId: clinic.id,
      clinicName: clinic.name,
      location: clinic.location,
      totalPatients: patients.length,
      totalAppointments: appointments.length,
      staffCount: doctors.length,
      performanceScore: ((appointments.length * 0.5 + patients.length * 0.3 + doctors.length * 0.2) / 10).toFixed(2)
    }
  })

  res.json({ ok: true, performance })
})

// Get real-time dashboard data
router.get('/dashboard', checkUserType('ministry'), (req, res) => {
  const todayAppointments = db.get('appointments').filter(a => {
    const today = new Date().toDateString()
    return new Date(a.scheduledTime).toDateString() === today
  }).value()

  const activeTeleMedicine = db.get('teleConsultations').filter(t => t.status === 'active').value()
  
  const bedOccupancy = {
    total: 100,
    occupied: 78,
    available: 22,
    percentage: 78
  }

  const dashboard = {
    todayAppointments: todayAppointments.length,
    activeTelemedicine: activeTeleMedicine.length,
    bedOccupancy,
    timestamp: new Date().toISOString()
  }

  res.json({ ok: true, dashboard })
})

// Create ministry report
router.post('/reports', checkUserType('ministry'), (req, res) => {
  const { title, description, reportType, period } = req.body
  
  if (!title || !reportType) {
    return res.status(400).json({ error: 'title and reportType required' })
  }

  const report = {
    id: nanoid(),
    title,
    description: description || '',
    reportType,
    period: period || 'monthly',
    createdBy: req.user.sub,
    createdAt: Date.now(),
    status: 'published'
  }

  db.get('ministry_reports').push(report).write()

  res.json({ ok: true, report, message: 'Report created successfully' })
})

// Log outbreak/disease alert
router.post('/disease-alert', checkUserType('ministry'), (req, res) => {
  const { disease, location, caseCount, severity } = req.body
  
  if (!disease || !location || !caseCount) {
    return res.status(400).json({ error: 'disease, location, and caseCount required' })
  }

  const alert = {
    id: nanoid(),
    disease,
    location,
    caseCount,
    severity: severity || 'moderate',
    reportedBy: req.user.sub,
    timestamp: Date.now(),
    status: 'active'
  }

  db.get('disease_tracking').push(alert).write()

  db.get('audit_logs').push({
    id: nanoid(),
    userId: req.user.sub,
    action: 'Disease outbreak reported',
    objectType: 'disease_alert',
    objectId: alert.id,
    timestamp: Date.now()
  }).write()

  res.json({ ok: true, alert, message: 'Disease alert logged successfully' })
})

module.exports = router
