/* eslint-env node */
const express = require('express')
const router = express.Router()
const { nanoid } = require('nanoid')
const db = require('../db')

// Start telemedicine session
router.post('/', (req, res) => {
  const { patientId, clinicianId } = req.body
  if (!patientId || !clinicianId) return res.status(400).json({ error: 'patientId and clinicianId required' })
  const session = {
    id: nanoid(),
    patientId,
    clinicianId,
    startTime: new Date().toISOString(),
    endTime: null,
    recordingLink: null,
    status: 'active',
    createdAt: Date.now()
  }
  db.get('teleConsultations').push(session).write()
  db.get('logs').push({ id: nanoid(), type: 'telecon.start', at: Date.now(), sessionId: session.id }).write()
  res.json({ ok: true, session })
})

// End session
router.put('/:id/end', (req, res) => {
  const { recordingLink } = req.body
  const session = db.get('teleConsultations').find({ id: req.params.id }).assign({
    endTime: new Date().toISOString(),
    status: 'completed',
    recordingLink: recordingLink || null
  }).write()
  db.get('logs').push({ id: nanoid(), type: 'telecon.end', at: Date.now(), sessionId: req.params.id }).write()
  res.json({ ok: true, session })
})

// Get sessions for patient
router.get('/patient/:patientId', (req, res) => {
  const sessions = db.get('teleConsultations').filter({ patientId: req.params.patientId }).value()
  res.json({ ok: true, sessions })
})

module.exports = router
