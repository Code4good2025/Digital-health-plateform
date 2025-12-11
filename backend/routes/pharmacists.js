const express = require('express')
const router = express.Router()
const { nanoid } = require('nanoid')
const db = require('../db')
const { checkUserType } = require('../utils/rbac')

// Get all pharmacists
router.get('/', checkUserType('clinic_admin', 'super_admin'), (req, res) => {
  const pharmacists = db.get('pharmacists').value()
  res.json({ ok: true, pharmacists })
})

// Register pharmacist
router.post('/', checkUserType('clinic_admin', 'super_admin'), (req, res) => {
  const { name, email, phone, licenseNumber, clinicId } = req.body
  
  if (!name || !email || !phone) {
    return res.status(400).json({ error: 'name, email, and phone required' })
  }

  const existing = db.get('pharmacists').find({ email }).value()
  if (existing) return res.status(400).json({ error: 'pharmacist already registered' })

  const pharmacist = {
    id: nanoid(),
    name,
    email,
    phone,
    licenseNumber: licenseNumber || '',
    clinicId: clinicId || req.user.clinicId,
    verified: false,
    createdAt: Date.now()
  }

  db.get('pharmacists').push(pharmacist).write()
  
  db.get('audit_logs').push({
    id: nanoid(),
    userId: req.user.sub,
    action: 'Pharmacist registered',
    objectType: 'pharmacist',
    objectId: pharmacist.id,
    timestamp: Date.now()
  }).write()

  res.json({ ok: true, pharmacist, message: 'Pharmacist registered successfully' })
})

// Get pharmacist by ID
router.get('/:id', (req, res) => {
  const pharmacist = db.get('pharmacists').find({ id: req.params.id }).value()
  if (!pharmacist) return res.status(404).json({ error: 'pharmacist not found' })
  res.json({ ok: true, pharmacist })
})

// Get pharmacy inventory for pharmacist
router.get('/:id/inventory', checkUserType('pharmacist', 'clinic_admin'), (req, res) => {
  const inventory = db.get('pharmacy_inventory').filter({ clinicId: req.user.clinicId }).value()
  res.json({ ok: true, inventory })
})

// Issue medication (pharmacist)
router.post('/:id/dispense', checkUserType('pharmacist', 'clinic_admin'), (req, res) => {
  const { prescriptionId, quantity, patientId } = req.body
  
  if (!prescriptionId || !quantity) {
    return res.status(400).json({ error: 'prescriptionId and quantity required' })
  }

  const record = {
    id: nanoid(),
    prescriptionId,
    patientId,
    quantity,
    dispensedBy: req.user.sub,
    clinicId: req.user.clinicId,
    timestamp: Date.now()
  }

  db.get('prescriptions').find({ id: prescriptionId }).assign({ status: 'dispensed' }).write()
  db.get('audit_logs').push({
    id: nanoid(),
    userId: req.user.sub,
    action: 'Medication dispensed',
    objectType: 'prescription',
    objectId: prescriptionId,
    timestamp: Date.now()
  }).write()

  res.json({ ok: true, record, message: 'Medication dispensed successfully' })
})

// Verify drug QR code
router.post('/verify-drug', (req, res) => {
  const { batchToken } = req.body
  if (!batchToken) return res.status(400).json({ error: 'batchToken required' })

  const batch = db.get('batches').find({ token: batchToken }).value()
  if (!batch) return res.status(404).json({ error: 'batch not found' })

  res.json({ ok: true, batch, verified: true })
})

module.exports = router
