const express = require('express')
const router = express.Router()
const { nanoid } = require('nanoid')
const db = require('../db')

// Book appointment
router.post('/', (req, res) => {
  const { patientId, clinicId, time, reason } = req.body
  if (!patientId || !time) return res.status(400).json({ error: 'patientId and time required' })
  const appt = { id: nanoid(), patientId, clinicId: clinicId || null, time, reason: reason || null, status: 'booked', createdAt: Date.now() }
  db.get('appointments').push(appt).write()
  db.get('logs').push({ id: nanoid(), type: 'appointment.create', at: Date.now(), appointmentId: appt.id }).write()
  res.json({ ok: true, appt })
})

// List appointments
router.get('/', (req, res) => {
  const patientId = req.query.patientId
  let appts = db.get('appointments').value()
  if (patientId) appts = appts.filter(a => a.patientId === patientId)
  res.json({ ok: true, appts })
})

// Update status / cancel
router.put('/:id', (req, res) => {
  const id = req.params.id
  const update = req.body
  const appt = db.get('appointments').find({ id }).assign(update).write()
  db.get('logs').push({ id: nanoid(), type: 'appointment.update', at: Date.now(), appointmentId: id }).write()
  res.json({ ok: true, appt })
})

module.exports = router
