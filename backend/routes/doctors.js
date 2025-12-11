const express = require('express')
const router = express.Router()
const { nanoid } = require('nanoid')
const db = require('../db')
const { checkUserType } = require('../utils/rbac')

// Get all doctors
router.get('/', checkUserType('clinic_admin', 'super_admin'), (req, res) => {
  const doctors = db.get('doctors').value()
  res.json({ ok: true, doctors })
})

// Register a doctor (by clinic admin or super admin)
router.post('/', checkUserType('clinic_admin', 'super_admin'), (req, res) => {
  const { name, email, phone, specialization, licenseNumber, clinicId } = req.body
  
  if (!name || !email || !phone) {
    return res.status(400).json({ error: 'name, email, and phone required' })
  }

  // Check if doctor already exists
  const existing = db.get('doctors').find({ email }).value()
  if (existing) return res.status(400).json({ error: 'doctor already registered' })

  const doctor = {
    id: nanoid(),
    name,
    email,
    phone,
    specialization: specialization || 'General Practice',
    licenseNumber: licenseNumber || '',
    clinicId: clinicId || req.user.clinicId,
    verified: false,
    createdAt: Date.now()
  }

  db.get('doctors').push(doctor).write()
  
  db.get('audit_logs').push({
    id: nanoid(),
    userId: req.user.sub,
    action: 'Doctor registered',
    objectType: 'doctor',
    objectId: doctor.id,
    timestamp: Date.now()
  }).write()

  res.json({ ok: true, doctor, message: 'Doctor registered successfully' })
})

// Get doctor by ID
router.get('/:id', (req, res) => {
  const doctor = db.get('doctors').find({ id: req.params.id }).value()
  if (!doctor) return res.status(404).json({ error: 'doctor not found' })
  res.json({ ok: true, doctor })
})

// Update doctor
router.put('/:id', checkUserType('clinic_admin', 'super_admin'), (req, res) => {
  const doctor = db.get('doctors').find({ id: req.params.id }).value()
  if (!doctor) return res.status(404).json({ error: 'doctor not found' })

  const updated = { ...doctor, ...req.body, id: doctor.id }
  db.get('doctors').find({ id: req.params.id }).assign(updated).write()

  res.json({ ok: true, doctor: updated })
})

// Delete doctor
router.delete('/:id', checkUserType('clinic_admin', 'super_admin'), (req, res) => {
  const doctor = db.get('doctors').find({ id: req.params.id }).value()
  if (!doctor) return res.status(404).json({ error: 'doctor not found' })

  db.get('doctors').remove({ id: req.params.id }).write()

  res.json({ ok: true, message: 'Doctor deleted' })
})

module.exports = router
