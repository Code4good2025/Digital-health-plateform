const express = require('express')
const router = express.Router()
const { nanoid } = require('nanoid')
const db = require('../db')
const { checkUserType } = require('../utils/rbac')

// Get all clinics (super admin)
router.get('/clinics', checkUserType('super_admin'), (req, res) => {
  const clinics = db.get('clinics').value()
  res.json({ ok: true, clinics })
})

// Register new clinic (super admin)
router.post('/clinics', checkUserType('super_admin'), (req, res) => {
  const { name, location, adminId, email, phone } = req.body
  
  if (!name || !location || !adminId) {
    return res.status(400).json({ error: 'name, location, and adminId required' })
  }

  const clinic = {
    id: nanoid(),
    name,
    location,
    adminId,
    email: email || '',
    phone: phone || '',
    verified: false,
    status: 'pending',
    createdAt: Date.now()
  }

  db.get('clinics').push(clinic).write()

  db.get('audit_logs').push({
    id: nanoid(),
    userId: req.user.sub,
    action: 'Clinic registered',
    objectType: 'clinic',
    objectId: clinic.id,
    timestamp: Date.now()
  }).write()

  res.json({ ok: true, clinic, message: 'Clinic registered successfully' })
})

// Verify clinic (super admin)
router.put('/clinics/:id/verify', checkUserType('super_admin'), (req, res) => {
  const clinic = db.get('clinics').find({ id: req.params.id }).value()
  if (!clinic) return res.status(404).json({ error: 'clinic not found' })

  db.get('clinics').find({ id: req.params.id }).assign({ verified: true, status: 'active' }).write()

  db.get('audit_logs').push({
    id: nanoid(),
    userId: req.user.sub,
    action: 'Clinic verified',
    objectType: 'clinic',
    objectId: clinic.id,
    timestamp: Date.now()
  }).write()

  res.json({ ok: true, message: 'Clinic verified successfully' })
})

// Suspend clinic (super admin)
router.put('/clinics/:id/suspend', checkUserType('super_admin'), (req, res) => {
  const clinic = db.get('clinics').find({ id: req.params.id }).value()
  if (!clinic) return res.status(404).json({ error: 'clinic not found' })

  db.get('clinics').find({ id: req.params.id }).assign({ status: 'suspended' }).write()

  res.json({ ok: true, message: 'Clinic suspended' })
})

// Get all users (super admin)
router.get('/users', checkUserType('super_admin'), (req, res) => {
  const users = db.get('users').value()
  res.json({ ok: true, users })
})

// Get user by ID (super admin)
router.get('/users/:id', checkUserType('super_admin'), (req, res) => {
  const user = db.get('users').find({ id: req.params.id }).value()
  if (!user) return res.status(404).json({ error: 'user not found' })
  res.json({ ok: true, user })
})

// Update user role (super admin)
router.put('/users/:id/role', checkUserType('super_admin'), (req, res) => {
  const { userType, role } = req.body
  
  if (!userType && !role) {
    return res.status(400).json({ error: 'userType or role required' })
  }

  const user = db.get('users').find({ id: req.params.id }).value()
  if (!user) return res.status(404).json({ error: 'user not found' })

  const updated = { 
    ...user, 
    ...(userType && { userType }), 
    ...(role && { role }) 
  }
  db.get('users').find({ id: req.params.id }).assign(updated).write()

  db.get('audit_logs').push({
    id: nanoid(),
    userId: req.user.sub,
    action: `User role updated to ${role || userType}`,
    objectType: 'user',
    objectId: user.id,
    timestamp: Date.now()
  }).write()

  res.json({ ok: true, user: updated })
})

// Get system analytics (super admin)
router.get('/analytics', checkUserType('super_admin'), (req, res) => {
  const users = db.get('users').value()
  const clinics = db.get('clinics').value()
  const appointments = db.get('appointments').value()
  const patients = db.get('patients').value()

  const analytics = {
    totalUsers: users.length,
    totalClinics: clinics.length,
    activeClinics: clinics.filter(c => c.status === 'active').length,
    totalAppointments: appointments.length,
    totalPatients: patients.length,
    usersByType: {
      patients: users.filter(u => u.userType === 'patient').length,
      doctors: users.filter(u => u.userType === 'doctor').length,
      clinic_admins: users.filter(u => u.userType === 'clinic_admin').length,
      pharmacists: users.filter(u => u.userType === 'pharmacist').length,
      lab_technicians: users.filter(u => u.userType === 'lab_technician').length,
      ministry: users.filter(u => u.userType === 'ministry').length,
      super_admin: users.filter(u => u.userType === 'super_admin').length
    }
  }

  res.json({ ok: true, analytics })
})

// Access audit logs (super admin)
router.get('/audit-logs', checkUserType('super_admin'), (req, res) => {
  const logs = db.get('audit_logs').value()
  const sortedLogs = logs.sort((a, b) => b.timestamp - a.timestamp).slice(0, 100)
  res.json({ ok: true, logs: sortedLogs })
})

// Get system settings (super admin)
router.get('/settings', checkUserType('super_admin'), (req, res) => {
  const settings = db.get('system_settings').value()
  res.json({ ok: true, settings })
})

// Update system settings (super admin)
router.put('/settings', checkUserType('super_admin'), (req, res) => {
  const { key, value } = req.body
  
  if (!key || !value) {
    return res.status(400).json({ error: 'key and value required' })
  }

  const existing = db.get('system_settings').find({ key }).value()
  
  if (existing) {
    db.get('system_settings').find({ key }).assign({ value, updatedAt: Date.now() }).write()
  } else {
    db.get('system_settings').push({ 
      id: nanoid(), 
      key, 
      value, 
      createdAt: Date.now() 
    }).write()
  }

  res.json({ ok: true, message: 'Setting updated successfully' })
})

module.exports = router
