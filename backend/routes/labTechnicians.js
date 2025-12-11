const express = require('express')
const router = express.Router()
const { nanoid } = require('nanoid')
const db = require('../db')
const { checkUserType } = require('../utils/rbac')

// Get all lab technicians
router.get('/', checkUserType('clinic_admin', 'super_admin'), (req, res) => {
  const techs = db.get('lab_technicians').value()
  res.json({ ok: true, technicians: techs })
})

// Register lab technician
router.post('/', checkUserType('clinic_admin', 'super_admin'), (req, res) => {
  const { name, email, phone, certification, clinicId } = req.body
  
  if (!name || !email || !phone) {
    return res.status(400).json({ error: 'name, email, and phone required' })
  }

  const existing = db.get('lab_technicians').find({ email }).value()
  if (existing) return res.status(400).json({ error: 'technician already registered' })

  const technician = {
    id: nanoid(),
    name,
    email,
    phone,
    certification: certification || '',
    clinicId: clinicId || req.user.clinicId,
    verified: false,
    createdAt: Date.now()
  }

  db.get('lab_technicians').push(technician).write()
  
  db.get('audit_logs').push({
    id: nanoid(),
    userId: req.user.sub,
    action: 'Lab technician registered',
    objectType: 'lab_technician',
    objectId: technician.id,
    timestamp: Date.now()
  }).write()

  res.json({ ok: true, technician, message: 'Lab technician registered successfully' })
})

// Get all lab tests for clinic
router.get('/tests', checkUserType('lab_technician', 'clinic_admin', 'doctor'), (req, res) => {
  const tests = db.get('lab_tests').filter({ clinicId: req.user.clinicId }).value()
  res.json({ ok: true, tests })
})

// Record lab result
router.post('/results', checkUserType('lab_technician'), (req, res) => {
  const { testId, patientId, results, notes, attachments } = req.body
  
  if (!testId || !patientId || !results) {
    return res.status(400).json({ error: 'testId, patientId, and results required' })
  }

  const labResult = {
    id: nanoid(),
    testId,
    patientId,
    results,
    notes: notes || '',
    attachments: attachments || [],
    recordedBy: req.user.sub,
    clinicId: req.user.clinicId,
    status: 'completed',
    timestamp: Date.now()
  }

  db.get('lab_results').push(labResult).write()
  db.get('lab_tests').find({ id: testId }).assign({ status: 'completed', resultId: labResult.id }).write()

  db.get('audit_logs').push({
    id: nanoid(),
    userId: req.user.sub,
    action: 'Lab result recorded',
    objectType: 'lab_result',
    objectId: labResult.id,
    timestamp: Date.now()
  }).write()

  res.json({ ok: true, labResult, message: 'Lab result recorded successfully' })
})

// Upload lab file
router.post('/upload', checkUserType('lab_technician'), (req, res) => {
  const { testId, fileUrl, fileName } = req.body
  
  if (!testId || !fileUrl) {
    return res.status(400).json({ error: 'testId and fileUrl required' })
  }

  const file = {
    id: nanoid(),
    testId,
    fileUrl,
    fileName: fileName || 'lab_file',
    uploadedBy: req.user.sub,
    timestamp: Date.now()
  }

  // Store file reference in test
  const test = db.get('lab_tests').find({ id: testId }).value()
  if (!test) return res.status(404).json({ error: 'test not found' })

  const attachments = test.attachments || []
  attachments.push(file)
  db.get('lab_tests').find({ id: testId }).assign({ attachments }).write()

  res.json({ ok: true, file, message: 'File uploaded successfully' })
})

// Get lab result by ID
router.get('/results/:id', (req, res) => {
  const result = db.get('lab_results').find({ id: req.params.id }).value()
  if (!result) return res.status(404).json({ error: 'result not found' })
  res.json({ ok: true, result })
})

module.exports = router
