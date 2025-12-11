const express = require('express')
const router = express.Router()
const { nanoid } = require('nanoid')
const db = require('../db')
const { sendSMS } = require('../utils/sms')
const { sendEmail } = require('../utils/email')
const { enableAutoGeneration } = require('../utils/autoOtp')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')
const crypto = require('crypto')

const JWT_SECRET = process.env.JWT_SECRET || 'change-me-jwt-secret'
const OTP_TTL_MS = 1000 * 60 * 5 // 5 minutes

// Request OTP via Phone
router.post('/request-otp', async (req, res) => {
  const { phone } = req.body
  if (!phone) return res.status(400).json({ error: 'phone required' })

  // Secure random 6-digit code
  const code = String(crypto.randomInt(100000, 1000000))
  const expiresAt = Date.now() + OTP_TTL_MS
  // Hash OTP before storing
  const hashedCode = await bcrypt.hash(code, 10)
  const otp = { id: nanoid(), phone, hashedCode, createdAt: Date.now(), expiresAt }
  db.get('otps').push(otp).write()

  console.log('\n' + '='.repeat(75))
  console.log('📱 OTP REQUESTED VIA PHONE (SMS)')
  console.log('='.repeat(75))
  console.log(`📞 Phone: ${phone}`)
  console.log(`🔐 OTP Code: ${code}`)
  console.log('='.repeat(75))
  console.log('📌 CHECK CONSOLE ABOVE FOR OTP CODE')
  console.log('   The OTP code will be sent via SMS')
  console.log('='.repeat(75) + '\n')

  await sendSMS(phone, `Your DHP OTP code is ${code}. This code expires in 5 minutes.`)
  return res.json({ ok: true, message: 'OTP sent to your phone. Check SMS for the code.', expiresAt, code: process.env.DEBUG_OTP === 'true' ? code : undefined })
})

// Request OTP via Email
router.post('/request-email-otp', async (req, res) => {
  const { email } = req.body
  if (!email) return res.status(400).json({ error: 'email required' })

  // Secure random 6-digit code
  const code = String(crypto.randomInt(100000, 1000000))
  const expiresAt = Date.now() + OTP_TTL_MS
  // Hash OTP before storing
  const hashedCode = await bcrypt.hash(code, 10)
  const otp = { id: nanoid(), email, hashedCode, createdAt: Date.now(), expiresAt }
  db.get('otps').push(otp).write()

  console.log('\n' + '='.repeat(75))
  console.log('📧 OTP REQUESTED VIA EMAIL')
  console.log('='.repeat(75))
  console.log(`📨 Email: ${email}`)
  console.log(`🔐 OTP Code: ${code}`)
  console.log('='.repeat(75))
  console.log('📌 CHECK CONSOLE ABOVE FOR OTP CODE')
  console.log('   The OTP code will be sent via Email')
  console.log('='.repeat(75) + '\n')

  await sendEmail(email, `Your DHP OTP code is ${code}. This code expires in 5 minutes.`)
  return res.json({ ok: true, message: 'OTP sent to your email. Check inbox for the code.', expiresAt, code: process.env.DEBUG_OTP === 'true' ? code : undefined })
})

// Verify OTP and return JWT
router.post('/verify-otp', (req, res) => {
  const { phone, code, name } = req.body
  if (!phone || !code) return res.status(400).json({ error: 'phone and code required' })

  // find latest OTP record for phone
  const otpRecord = db.get('otps').filter({ phone }).sortBy('createdAt').last().value()
  if (!otpRecord) return res.status(400).json({ error: 'invalid otp' })
  if (Date.now() - otpRecord.createdAt > OTP_TTL_MS) return res.status(400).json({ error: 'otp expired' })

  // Compare provided code with hashed code
  const match = bcrypt.compareSync(code, otpRecord.hashedCode)
  if (!match) return res.status(400).json({ error: 'invalid otp' })

  // find or create user
  let user = db.get('users').find({ phone }).value()
  if (!user) {
    user = { id: nanoid(), phone, name: name || null, role: 'patient', createdAt: Date.now() }
    db.get('users').push(user).write()
  }

  // Enable auto OTP generation for this phone number
  enableAutoGeneration('phone', phone)

  const token = jwt.sign({ sub: user.id, role: user.role }, JWT_SECRET, { expiresIn: '7d' })
  return res.json({ ok: true, token, user, autoOTPEnabled: true, message: 'Auto OTP enabled - new code every 5 minutes' })
})

// Verify Email OTP and Register
router.post('/verify-email-otp', (req, res) => {
  const { email, code, name, userType, role, clinicName, clinicLocation } = req.body
  if (!email || !code) return res.status(400).json({ error: 'email and code required' })

  // find latest OTP record for email
  const otpRecord = db.get('otps').filter({ email }).sortBy('createdAt').last().value()
  if (!otpRecord) return res.status(400).json({ error: 'invalid otp' })
  if (Date.now() - otpRecord.createdAt > OTP_TTL_MS) return res.status(400).json({ error: 'otp expired' })

  // Compare provided code with hashed code
  const match = bcrypt.compareSync(code, otpRecord.hashedCode)
  if (!match) return res.status(400).json({ error: 'invalid otp' })

  // find or create user
  let user = db.get('users').find({ email }).value()
  if (!user) {
    user = {
      id: nanoid(),
      email,
      name: name || null,
      role: role || 'patient',
      userType,
      createdAt: Date.now()
    }
    db.get('users').push(user).write()

    // If clinic registration, also create clinic record
    if (userType === 'clinic') {
      const clinic = {
        id: nanoid(),
        adminId: user.id,
        name: clinicName || 'Clinic',
        location: clinicLocation || '',
        createdAt: Date.now()
      }
      db.get('clinics').push(clinic).write()
      user.clinicId = clinic.id
    }

    // Log audit event
    db.get('logs').push({
      id: nanoid(),
      action: `User registered as ${userType}`,
      userId: user.id,
      createdAt: Date.now()
    }).write()
  }

  // Enable auto OTP generation for this email
  enableAutoGeneration('email', email)

  const token = jwt.sign({ sub: user.id, role: user.role }, JWT_SECRET, { expiresIn: '7d' })
  return res.json({ ok: true, token, user, autoOTPEnabled: true, message: 'Auto OTP enabled - new code every 5 minutes' })
})

// Registration endpoint for combined phone+email verification
router.post('/register', async (req, res) => {
  const { name, phone, email, userType, role, clinicName, clinicLocation, contactMethod } = req.body

  if (!name || !userType) {
    return res.status(400).json({ error: 'name and userType required' })
  }

  if (contactMethod === 'phone' && !phone) {
    return res.status(400).json({ error: 'phone required for phone verification' })
  }

  if (contactMethod === 'email' && !email) {
    return res.status(400).json({ error: 'email required for email verification' })
  }

  // Check if user already exists
  if (contactMethod === 'phone') {
    const existing = db.get('users').find({ phone }).value()
    if (existing) return res.status(400).json({ error: 'phone already registered' })
  } else {
    const existing = db.get('users').find({ email }).value()
    if (existing) return res.status(400).json({ error: 'email already registered' })
  }
  // If OTP is optional (disabled), create user immediately and return token
  const OTP_OPTIONAL = process.env.OTP_OPTIONAL === 'true' || process.env.SKIP_OTP === 'true'
  if (OTP_OPTIONAL) {
    let user
    if (contactMethod === 'phone') {
      user = { id: nanoid(), phone, name: name || null, role: role || 'patient', userType, createdAt: Date.now() }
      db.get('users').push(user).write()
    } else {
      user = { id: nanoid(), email, name: name || null, role: role || 'patient', userType, createdAt: Date.now() }
      db.get('users').push(user).write()
      if (userType === 'clinic') {
        const clinic = { id: nanoid(), adminId: user.id, name: clinicName || 'Clinic', location: clinicLocation || '', createdAt: Date.now() }
        db.get('clinics').push(clinic).write()
        user.clinicId = clinic.id
      }
    }

    const token = jwt.sign({ sub: user.id, role: user.role }, JWT_SECRET, { expiresIn: '7d' })
    return res.json({ ok: true, token, user, message: 'Registered without OTP (OTP optional mode)' })
  }

  return res.json({ ok: true, message: 'Ready to send OTP' })
})

// Expose a small config endpoint so frontend can adapt (is OTP optional?)
router.get('/config', (req, res) => {
  const OTP_OPTIONAL = process.env.OTP_OPTIONAL === 'true' || process.env.SKIP_OTP === 'true'
  res.json({ ok: true, otpOptional: OTP_OPTIONAL })
})

// Login or register directly (no OTP) - used when OTP is optional - supports all 7 user types
router.post('/login-or-register', (req, res) => {
  const { phone, email, name, userType, role, clinicName, clinicLocation } = req.body
  if (!phone && !email) return res.status(400).json({ error: 'phone or email required' })
  
  if (!userType) return res.status(400).json({ error: 'userType required' })
  
  // Validate userType
  const validUserTypes = ['patient', 'doctor', 'clinic_admin', 'pharmacist', 'lab_technician', 'ministry', 'super_admin']
  if (!validUserTypes.includes(userType)) {
    return res.status(400).json({ error: 'Invalid userType' })
  }

  let user
  let isNewUser = false

  if (phone) {
    user = db.get('users').find({ phone }).value()
    if (!user) {
      isNewUser = true
      user = { 
        id: nanoid(), 
        phone, 
        name: name || null, 
        role: role || userType, 
        userType, 
        verified: false,
        createdAt: Date.now() 
      }
      db.get('users').push(user).write()
    }
  } else {
    user = db.get('users').find({ email }).value()
    if (!user) {
      isNewUser = true
      user = { 
        id: nanoid(), 
        email, 
        name: name || null, 
        role: role || userType, 
        userType, 
        verified: false,
        createdAt: Date.now() 
      }
      db.get('users').push(user).write()
    }
  }

  // Create user-type-specific records if new user
  if (isNewUser) {
    if (userType === 'clinic_admin') {
      const clinic = { 
        id: nanoid(), 
        adminId: user.id, 
        name: clinicName || 'Clinic', 
        location: clinicLocation || '', 
        verified: false,
        status: 'pending',
        createdAt: Date.now() 
      }
      db.get('clinics').push(clinic).write()
      user.clinicId = clinic.id
      db.get('users').find({ id: user.id }).assign({ clinicId: clinic.id }).write()
    } else if (userType === 'patient') {
      const patient = {
        id: nanoid(),
        userId: user.id,
        name: name || '',
        phone: phone || '',
        email: email || '',
        createdAt: Date.now()
      }
      db.get('patients').push(patient).write()
      user.patientId = patient.id
    } else if (userType === 'doctor') {
      const doctor = {
        id: nanoid(),
        userId: user.id,
        name: name || '',
        email: email || phone || '',
        specialization: 'General',
        verified: false,
        createdAt: Date.now()
      }
      db.get('doctors').push(doctor).write()
      user.doctorId = doctor.id
    } else if (userType === 'pharmacist') {
      const pharmacist = {
        id: nanoid(),
        userId: user.id,
        name: name || '',
        email: email || phone || '',
        verified: false,
        createdAt: Date.now()
      }
      db.get('pharmacists').push(pharmacist).write()
      user.pharmacistId = pharmacist.id
    } else if (userType === 'lab_technician') {
      const technician = {
        id: nanoid(),
        userId: user.id,
        name: name || '',
        email: email || phone || '',
        verified: false,
        createdAt: Date.now()
      }
      db.get('lab_technicians').push(technician).write()
      user.technicianId = technician.id
    }

    // Log audit event
    db.get('audit_logs').push({
      id: nanoid(),
      action: `User registered as ${userType}`,
      userId: user.id,
      userType,
      createdAt: Date.now()
    }).write()
  }

  const token = jwt.sign({ sub: user.id, role: user.role, userType: user.userType }, JWT_SECRET, { expiresIn: '7d' })
  return res.json({ ok: true, token, user, message: `Logged in as ${userType}` })
})

// Change password for authenticated user
router.post('/change-password', async (req, res) => {
  const auth = req.headers.authorization
  if (!auth) return res.status(401).json({ error: 'missing auth' })
  const parts = auth.split(' ')
  if (parts.length !== 2) return res.status(401).json({ error: 'bad auth' })
  let payload
  try {
    payload = jwt.verify(parts[1], JWT_SECRET)
  } catch {
    return res.status(401).json({ error: 'invalid token' })
  }

  const userId = payload.sub || payload.id
  const user = db.get('users').find({ id: userId }).value()
  if (!user) return res.status(404).json({ error: 'user not found' })

  const { currentPassword, newPassword } = req.body
  if (!newPassword) return res.status(400).json({ error: 'newPassword required' })

  // If existing password is set, require currentPassword
  if (user.passwordHash) {
    if (!currentPassword) return res.status(400).json({ error: 'currentPassword required' })
    const ok = await bcrypt.compare(currentPassword, user.passwordHash)
    if (!ok) return res.status(400).json({ error: 'current password incorrect' })
  }

  const newHash = await bcrypt.hash(newPassword, 10)
  db.get('users').find({ id: userId }).assign({ passwordHash: newHash }).write()
  db.get('logs').push({ id: nanoid(), type: 'user.password.change', at: Date.now(), userId }).write()
  return res.json({ ok: true, message: 'password changed' })
})

module.exports = router

