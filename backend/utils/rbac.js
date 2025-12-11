// Role-Based Access Control (RBAC) for all 7 user types

const PERMISSIONS = {
  // Patient permissions
  patient: {
    canViewOwnProfile: true,
    canViewOwnRecords: true,
    canBookAppointments: true,
    canAccessTelemedicine: true,
    canViewPrescriptions: true,
    canViewLabResults: true,
    canAccessHealthMetrics: true,
    canDownloadRecords: true
  },

  // Doctor permissions
  doctor: {
    canViewPatients: true,
    canViewPatientRecords: true,
    canCreateDiagnosis: true,
    canIssuePrescriptions: true,
    canAccessTelemedicine: true,
    canApproveLabRequests: true,
    canViewAppointments: true,
    canUpdateMedicalNotes: true,
    canAccessPatientHistory: true
  },

  // Clinic Admin permissions
  clinic_admin: {
    canManageClinic: true,
    canManageDoctors: true,
    canManageStaff: true,
    canManageSchedules: true,
    canViewClinicDashboard: true,
    canManagePatients: true,
    canApproveBilling: true,
    canGenerateClinicReports: true,
    canViewClinicAnalytics: true,
    canManageSettings: true,
    canAccessSecurityLogs: true
  },

  // Pharmacist permissions
  pharmacist: {
    canViewPrescriptions: true,
    canIssueMedications: true,
    canManageInventory: true,
    canVerifyDrugQR: true,
    canTrackStock: true,
    canGeneratePharmacyReports: true,
    canAccessDrugDatabase: true,
    canNotifyPatients: true
  },

  // Lab Technician permissions
  lab_technician: {
    canViewLabTests: true,
    canRecordLabResults: true,
    canUploadLabFiles: true,
    canNotifyDoctors: true,
    canNotifyPatients: true,
    canAccessLabReports: true,
    canManageLabSamples: true
  },

  // Ministry of Health permissions
  ministry: {
    canViewNationalAnalytics: true,
    canTrackDiseaseTrends: true,
    canMonitorClinicPerformance: true,
    canGenerateNationalReports: true,
    canAccessRealTimeDashboard: true,
    canViewBedOccupancy: true,
    canViewHealthStatistics: true,
    canExportData: true,
    canMonitorOutbreaks: true
  },

  // Super Admin permissions
  super_admin: {
    canManageAllClinics: true,
    canCreateClinics: true,
    canSuspendClinics: true,
    canVerifyClinics: true,
    canManageAllUsers: true,
    canManageRoles: true,
    canManagePermissions: true,
    canAccessGlobalSettings: true,
    canViewSystemAnalytics: true,
    canAccessAllData: true,
    canManageSubscriptions: true,
    canGenerateSystemReports: true,
    canAccessAuditLogs: true
  }
}

// Check if user has permission
function hasPermission(userType, permission) {
  const userPermissions = PERMISSIONS[userType]
  if (!userPermissions) return false
  return userPermissions[permission] === true
}

// Middleware to check permission
function checkPermission(requiredPermission) {
  return (req, res, next) => {
    const userType = req.user?.userType
    if (!userType) return res.status(401).json({ error: 'Unauthorized: No user type' })
    
    if (!hasPermission(userType, requiredPermission)) {
      return res.status(403).json({ error: `Forbidden: Requires ${requiredPermission}` })
    }
    
    next()
  }
}

// Middleware to check user type
function checkUserType(...allowedTypes) {
  return (req, res, next) => {
    const userType = req.user?.userType
    if (!userType) return res.status(401).json({ error: 'Unauthorized: No user type' })
    
    if (!allowedTypes.includes(userType)) {
      return res.status(403).json({ error: `Forbidden: This action is for ${allowedTypes.join(', ')} only` })
    }
    
    next()
  }
}

module.exports = {
  PERMISSIONS,
  hasPermission,
  checkPermission,
  checkUserType
}
