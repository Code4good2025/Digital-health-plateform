/* eslint-env node */
const express = require('express')
const router = express.Router()
const { nanoid } = require('nanoid')
const db = require('../db')

// Create clinic
router.post('/', (req, res) => {
  const { name, location, contactPhone } = req.body
  if (!name || !location) return res.status(400).json({ error: 'name and location required' })
  const clinic = {
    id: nanoid(),
    name,
    location,
    contactPhone: contactPhone || null,
    createdAt: Date.now()
  }
  db.get('clinics').push(clinic).write()
  db.get('logs').push({ id: nanoid(), type: 'clinic.create', at: Date.now(), clinicId: clinic.id }).write()
  res.json({ ok: true, clinic })
})

// Get all clinics
router.get('/', (req, res) => {
  const clinics = db.get('clinics').value()
  res.json({ ok: true, clinics })
})

// Get clinic by ID
router.get('/:id', (req, res) => {
  const clinic = db.get('clinics').find({ id: req.params.id }).value()
  if (!clinic) return res.status(404).json({ error: 'not found' })
  res.json({ ok: true, clinic })
})

module.exports = router
