/* eslint-env node */
const express = require('express')
const router = express.Router()
const { nanoid } = require('nanoid')
const db = require('../db')

// Create patient record (visit notes)
router.post('/', (req, res) => {
  const { patientId, clinicianId, symptoms, diagnosis, prescriptions, notes, attachments } = req.body
  if (!patientId || !clinicianId) return res.status(400).json({ error: 'patientId and clinicianId required' })
  const record = {
    id: nanoid(),
    patientId,
    clinicianId,
    visitDate: new Date().toISOString(),
    symptoms: symptoms || null,
    diagnosis: diagnosis || null,
    prescriptions: prescriptions || [],
    notes: notes || null,
    attachments: attachments || [],
    createdAt: Date.now()
  }
  db.get('patientRecords').push(record).write()
  db.get('logs').push({ id: nanoid(), type: 'patient_record.create', at: Date.now(), recordId: record.id }).write()
  res.json({ ok: true, record })
})

// Get records for patient
router.get('/patient/:patientId', (req, res) => {
  const records = db.get('patientRecords').filter({ patientId: req.params.patientId }).value()
  res.json({ ok: true, records })
})

// Get all records (admin)
router.get('/', (req, res) => {
  const records = db.get('patientRecords').value()
  res.json({ ok: true, records })
})

module.exports = router
