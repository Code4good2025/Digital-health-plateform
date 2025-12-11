const express = require('express')
const router = express.Router()
const { nanoid } = require('nanoid')
const db = require('../db')

// Create patient record
router.post('/', (req, res) => {
  const data = req.body
  if (!data || !data.name || !data.phone) return res.status(400).json({ error: 'name and phone required' })
  const patient = Object.assign({ id: nanoid(), createdAt: Date.now() }, data)
  db.get('patients').push(patient).write()
  db.get('logs').push({ id: nanoid(), type: 'patient.create', at: Date.now(), patientId: patient.id }).write()
  res.json({ ok: true, patient })
})

// Get patient
router.get('/:id', (req, res) => {
  const id = req.params.id
  const patient = db.get('patients').find({ id }).value()
  if (!patient) return res.status(404).json({ error: 'not found' })
  res.json({ ok: true, patient })
})

// Search patients (basic)
router.get('/', (req, res) => {
  const q = (req.query.q || '').toLowerCase()
  let results = db.get('patients').value()
  if (q) results = results.filter(p => (p.name || '').toLowerCase().includes(q) || (p.phone || '').includes(q))
  res.json({ ok: true, results })
})

// Update patient
router.put('/:id', (req, res) => {
  const id = req.params.id
  const update = req.body
  const patient = db.get('patients').find({ id }).assign(update).write()
  db.get('logs').push({ id: nanoid(), type: 'patient.update', at: Date.now(), patientId: id }).write()
  res.json({ ok: true, patient })
})

// Delete patient (account removal)
router.delete('/:id', (req, res) => {
  const id = req.params.id
  const existing = db.get('patients').find({ id }).value()
  if (!existing) return res.status(404).json({ error: 'not found' })
  db.get('patients').remove({ id }).write()
  db.get('logs').push({ id: nanoid(), type: 'patient.delete', at: Date.now(), patientId: id }).write()
  res.json({ ok: true })
})

module.exports = router
