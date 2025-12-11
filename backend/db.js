const low = require('lowdb')
const FileSync = require('lowdb/adapters/FileSync')
const adapter = new FileSync('backend-db.json')
const db = low(adapter)

// Initialize with comprehensive schema for all 7 user types
db.defaults({
  // ===== USERS & AUTHENTICATION =====
  // User types: patient, doctor, clinic_admin, pharmacist, lab_technician, ministry, super_admin
  users: [
    {
      id: 'super-admin-seed-001',
      email: 'superadmin@dhp.sl',
      name: 'Platform Super Admin',
      userType: 'super_admin',
      role: 'super_admin',
      phone: '+2327777777',
      createdAt: Date.now(),
      verified: true
    }
  ],
  
  // ===== PATIENT MODULE =====
  patients: [],
  
  // ===== DOCTOR MODULE =====
  doctors: [],
  
  // ===== CLINIC ADMIN MODULE =====
  clinic_admins: [],
  
  // ===== CLINIC MANAGEMENT =====
  clinics: [],
  
  // ===== PHARMACY MODULE =====
  pharmacists: [],
  medicines: [],
  pharmacy_inventory: [],
  prescriptions: [],
  
  // ===== LABORATORY MODULE =====
  lab_technicians: [],
  lab_tests: [],
  lab_results: [],
  
  // ===== APPOINTMENTS & CONSULTATIONS =====
  appointments: [],
  teleConsultations: [],
  consultations: [],
  
  // ===== MEDICAL RECORDS =====
  patientRecords: [],
  medical_history: [],
  
  // ===== BILLING & TRANSACTIONS =====
  transactions: [],
  invoices: [],
  
  // ===== DRUG TRACKING =====
  batches: [],
  
  // ===== MINISTRY OF HEALTH DATA =====
  ministry_reports: [],
  disease_tracking: [],
  clinic_performance: [],
  
  // ===== SYSTEM DATA =====
  otps: [],
  logs: [],
  audit_logs: [],
  system_settings: [],
  
  // ===== NOTIFICATIONS =====
  notifications: []
}).write()

module.exports = db
