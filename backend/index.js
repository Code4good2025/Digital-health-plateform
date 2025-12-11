/* eslint-env node */
require('dotenv').config()
const express = require('express')
const bodyParser = require('body-parser')
const cors = require('cors')
const jwt = require('jsonwebtoken')
const authRoutes = require('./routes/auth')
const patientRoutes = require('./routes/patients')
const apptRoutes = require('./routes/appointments')
const clinicRoutes = require('./routes/clinics')
const patientRecordRoutes = require('./routes/patientRecords')
const teleconRoutes = require('./routes/teleConsultations')
const doctorRoutes = require('./routes/doctors')
const pharmacistRoutes = require('./routes/pharmacists')
const labTechRoutes = require('./routes/labTechnicians')
const ministryRoutes = require('./routes/ministry')
const superAdminRoutes = require('./routes/superAdmin')
const db = require('./db')
const { generateBatchToken, generateQrDataUrl, verifyBatchToken } = require('./utils/qr')

const app = express()
app.use(cors())
app.use(bodyParser.json())

const JWT_SECRET = process.env.JWT_SECRET || 'change-me-jwt-secret'

// Simple auth middleware
function requireAuth(req, res, next) {
  const auth = req.headers.authorization
  if (!auth) return res.status(401).json({ error: 'missing auth' })
  const parts = auth.split(' ')
  if (parts.length !== 2) return res.status(401).json({ error: 'bad auth' })
  try {
    const payload = jwt.verify(parts[1], JWT_SECRET)
    req.user = payload
    next()
  } catch {
    return res.status(401).json({ error: 'invalid token' })
  }
}

app.use('/auth', authRoutes)

// Dev helper: return a signed JWT for the dev user when running locally
app.get('/auth/dev-login', (req, res) => {
  if (process.env.NODE_ENV === 'production') return res.status(403).json({ error: 'not available' })
  const devUser = { sub: 'dev-user', name: 'Dev Patient', userType: 'patient', role: 'patient', email: 'dev@local' }
  const token = jwt.sign(devUser, JWT_SECRET)
  res.json({ ok: true, token, user: devUser })
})

// Module Routes
app.use('/patients', requireAuth, patientRoutes)
app.use('/appointments', requireAuth, apptRoutes)
app.use('/clinics', clinicRoutes)
app.use('/patient-records', requireAuth, patientRecordRoutes)
app.use('/telecons', requireAuth, teleconRoutes)
app.use('/doctors', requireAuth, doctorRoutes)
app.use('/pharmacists', requireAuth, pharmacistRoutes)
app.use('/lab-techs', requireAuth, labTechRoutes)
app.use('/ministry', requireAuth, ministryRoutes)
app.use('/admin', requireAuth, superAdminRoutes)

// Health metrics for patient (dev-friendly defaults)
app.get('/health-metrics', requireAuth, (req, res) => {
  // Return a simple vitals object; in real app this would come from DB
  const metrics = {
    weight: { value: 70, unit: 'kg', history: [] },
    bloodPressure: { value: '120/80', unit: 'mmHg', history: [] },
    glucose: { value: 95, unit: 'mg/dL', history: [] },
    pulse: { value: 72, unit: 'bpm', history: [] }
  }
  res.json({ ok: true, metrics })
})

// Generate QR for a drug batch (admin)
app.post('/admin/batches', requireAuth, async (req, res) => {
  if (req.user.userType !== 'pharmacist' && req.user.userType !== 'clinic_admin' && req.user.userType !== 'super_admin') {
    return res.status(403).json({ error: 'forbidden' })
  }
  const { batchId, meta } = req.body
  if (!batchId) return res.status(400).json({ error: 'batchId required' })
  const token = generateBatchToken(batchId, meta || {})
  const dataUrl = await generateQrDataUrl(token)
  // store batch minimally
  db.get('batches').push({ id: batchId, token, createdAt: Date.now(), meta }).write()
  res.json({ ok: true, token, qrDataUrl: dataUrl })
})

// Verify QR token (can be used by patient app offline if token cached)
app.post('/verify-qr', (req, res) => {
  const { token } = req.body
  if (!token) return res.status(400).json({ error: 'token required' })
  const payload = verifyBatchToken(token)
  if (!payload) return res.status(400).json({ error: 'invalid or expired token' })
  res.json({ ok: true, payload })
})

// System status endpoint
app.get('/', (req, res) => {
  const stats = {
    service: 'Digital Health Platform Backend',
    version: '1.0.0',
    status: 'operational',
    timestamp: new Date().toISOString(),
    users: db.get('users').size().value(),
    clinics: db.get('clinics').size().value(),
    userTypes: ['patient', 'doctor', 'clinic_admin', 'pharmacist', 'lab_technician', 'ministry', 'super_admin']
  }
  res.json({ ok: true, ...stats })
})

const PORT = process.env.PORT || 4000
app.listen(PORT, () => {
  console.log(`✅ DHP backend running on port ${PORT}`)
  console.log(`📊 Supported user types: patient, doctor, clinic_admin, pharmacist, lab_technician, ministry, super_admin`)
})
