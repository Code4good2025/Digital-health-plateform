import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { LanguageProvider } from './context/LanguageContext'
import { ProtectedRoute } from './components/ProtectedRoute'
import HomePage from './pages/HomePage'
import LoginSelectionPage from './pages/LoginSelectionPage'
import LoginPage from './pages/LoginPage'
import DoctorLoginPage from './pages/DoctorLoginPage'
import RegisterPage from './pages/RegisterPage'
import DoctorRegisterPage from './pages/DoctorRegisterPage'
import PatientDashboard from './pages/PatientDashboard'
import PatientDashboardPage from './pages/patient/PatientDashboard'
import PatientAppointmentsPage from './pages/patient/PatientAppointments'
import PatientRecordsPage from './pages/patient/PatientRecords'
import ClinicAdminDashboard from './pages/ClinicAdminDashboard'
import ClinicDashboard from './pages/ClinicDashboard'
import ClinicPatientsPage from './pages/ClinicPatientsPage'
import MinistryDashboard from './pages/MinistryDashboard'
import AppointmentsPage from './pages/AppointmentsPage'
import MedicalRecordsPage from './pages/MedicalRecordsPage'
import TelemedicinePage from './pages/TelemedicinePage'
import HealthMetricsPage from './pages/HealthMetricsPage'
import SettingsPage from './pages/SettingsPage'
import PatientsPage from './pages/PatientsPage'
import StaffPage from './pages/StaffPage'
import DrugInventoryPage from './pages/DrugInventoryPage'
import BillingPage from './pages/BillingPage'
import ClinicsPage from './pages/ClinicsPage'
import AnalyticsPage from './pages/AnalyticsPage'
import ClinicAppointmentsPage from './pages/ClinicAppointmentsPage'
import ClinicDashboardPage from './pages/clinic/ClinicDashboard'
import ClinicAppointments from './pages/clinic/ClinicAppointments'
import ClinicPatients from './pages/clinic/ClinicPatients'
import ClinicStaff from './pages/clinic/ClinicStaff'
import ClinicConsultationsPage from './pages/ClinicConsultationsPage'
import ClinicPharmacyPage from './pages/ClinicPharmacyPage'
import ClinicLaboratoryPage from './pages/ClinicLaboratoryPage'
import ClinicTelemedicinePage from './pages/ClinicTelemedicinePage'
import ClinicBillingPage from './pages/ClinicBillingPage'
import ClinicReportsPage from './pages/ClinicReportsPage'
import ClinicStaffPage from './pages/ClinicStaffPage'
import ClinicSecurityPage from './pages/ClinicSecurityPage'
import ClinicSettingsPage from './pages/ClinicSettingsPage'
import ClinicSearchPage from './pages/ClinicSearchPage'
import ClinicVerifyDrugPage from './pages/ClinicVerifyDrugPage'
import ClinicUploadResultsPage from './pages/ClinicUploadResultsPage'
import DoctorDashboard from './pages/DoctorDashboard'
import DoctorAppointments from './pages/doctor/DoctorAppointments'
import DoctorPatients from './pages/doctor/DoctorPatients'
import PharmacistDashboard from './pages/PharmacistDashboard'
import LabTechDashboard from './pages/LabTechDashboard'
import MinistryHealthDashboard from './pages/MinistryHealthDashboard'
import SuperAdminDashboard from './pages/SuperAdminDashboard'
import OTPVerification from './pages/OTPVerification'
import NotificationCenter from './pages/NotificationCenter'
import DownloadPage from './pages/DownloadPage'
import AdminDashboard from './pages/admin/AdminDashboard'
import ClinicsManagement from './pages/admin/ClinicsManagement'
import UserManagement from './pages/admin/UserManagement'
import AdminAnalytics from './pages/admin/AdminAnalytics'
import AdminSettings from './pages/admin/AdminSettings'
import './App.css'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <LanguageProvider>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/register/doctor" element={<DoctorRegisterPage />} />
          <Route path="/login" element={<LoginSelectionPage />} />
          <Route path="/login-selection" element={<LoginSelectionPage />} />
          <Route path="/login/clinic" element={<LoginPage dashboardType="clinic" />} />
          <Route path="/login/patient" element={<LoginPage dashboardType="patient" />} />
          <Route path="/login/ministry" element={<LoginPage dashboardType="ministry" />} />
          <Route path="/login/doctor" element={<DoctorLoginPage />} />
          <Route
            path="/patient"
            element={
              <ProtectedRoute>
                <PatientDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/patient/appointments"
            element={
              <ProtectedRoute>
                <PatientAppointmentsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/patient/records"
            element={
              <ProtectedRoute>
                <PatientRecordsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/patient/telemedicine"
            element={
              <ProtectedRoute>
                <TelemedicinePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/patient/health"
            element={
              <ProtectedRoute>
                <HealthMetricsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/patient/settings"
            element={
              <ProtectedRoute>
                <SettingsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/clinic-dashboard"
            element={
              <ProtectedRoute>
                <ClinicDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/clinic-patients"
            element={
              <ProtectedRoute>
                <ClinicPatientsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/clinic-appointments"
            element={
              <ProtectedRoute>
                <ClinicAppointmentsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/clinic-consultations"
            element={
              <ProtectedRoute>
                <ClinicConsultationsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/clinic-pharmacy"
            element={
              <ProtectedRoute>
                <ClinicPharmacyPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/clinic-laboratory"
            element={
              <ProtectedRoute>
                <ClinicLaboratoryPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/clinic-telemedicine"
            element={
              <ProtectedRoute>
                <ClinicTelemedicinePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/clinic-billing"
            element={
              <ProtectedRoute>
                <ClinicBillingPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/clinic-reports"
            element={
              <ProtectedRoute>
                <ClinicReportsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/clinic-staff"
            element={
              <ProtectedRoute>
                <ClinicStaffPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/clinic-security"
            element={
              <ProtectedRoute>
                <ClinicSecurityPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/clinic-settings"
            element={
              <ProtectedRoute>
                <ClinicSettingsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/clinic-search"
            element={
              <ProtectedRoute>
                <ClinicSearchPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/clinic-verify-drug"
            element={
              <ProtectedRoute>
                <ClinicVerifyDrugPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/clinic-upload-results"
            element={
              <ProtectedRoute>
                <ClinicUploadResultsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/clinic"
            element={
              <ProtectedRoute>
                <ClinicAdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route path="/clinic/dashboard" element={<ProtectedRoute><ClinicDashboardPage /></ProtectedRoute>} />
          <Route path="/clinic/appointments/manage" element={<ProtectedRoute><ClinicAppointments /></ProtectedRoute>} />
          <Route path="/clinic/patients/list" element={<ProtectedRoute><ClinicPatients /></ProtectedRoute>} />
          <Route path="/clinic/staff/list" element={<ProtectedRoute><ClinicStaff /></ProtectedRoute>} />
          <Route
            path="/clinic/patients"
            element={
              <ProtectedRoute>
                <PatientsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/clinic/staff"
            element={
              <ProtectedRoute>
                <StaffPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/clinic/drugs"
            element={
              <ProtectedRoute>
                <DrugInventoryPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/clinic/billing"
            element={
              <ProtectedRoute>
                <BillingPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/ministry"
            element={
              <ProtectedRoute>
                <MinistryDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/ministry/clinics"
            element={
              <ProtectedRoute>
                <ClinicsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/ministry/analytics"
            element={
              <ProtectedRoute>
                <AnalyticsPage />
              </ProtectedRoute>
            }
          />
          {/* Doctor Dashboard Routes */}
          <Route
            path="/doctor-dashboard"
            element={
              <ProtectedRoute>
                <DoctorDashboard />
              </ProtectedRoute>
            }
          />
          <Route path="/doctor-dashboard/appointments" element={<ProtectedRoute><DoctorAppointments /></ProtectedRoute>} />
          <Route path="/doctor-dashboard/patients" element={<ProtectedRoute><DoctorPatients /></ProtectedRoute>} />
          {/* Pharmacist Dashboard Routes */}
          <Route
            path="/pharmacist-dashboard"
            element={
              <ProtectedRoute>
                <PharmacistDashboard />
              </ProtectedRoute>
            }
          />
          {/* Lab Technician Dashboard Routes */}
          <Route
            path="/labtech-dashboard"
            element={
              <ProtectedRoute>
                <LabTechDashboard />
              </ProtectedRoute>
            }
          />
          {/* Ministry of Health Dashboard Routes */}
          <Route
            path="/ministry-dashboard"
            element={
              <ProtectedRoute>
                <MinistryHealthDashboard />
              </ProtectedRoute>
            }
          />
          {/* Super Admin Dashboard Routes */}
          <Route
            path="/super-admin-dashboard"
            element={
              <ProtectedRoute>
                <SuperAdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/otp"
            element={<OTPVerification />}
          />
          <Route
            path="/notifications"
            element={<ProtectedRoute><NotificationCenter /></ProtectedRoute>}
          />
          <Route
            path="/download"
            element={<DownloadPage />}
          />
          {/* Admin Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/clinics"
            element={
              <ProtectedRoute>
                <ClinicsManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <ProtectedRoute>
                <UserManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/analytics"
            element={
              <ProtectedRoute>
                <AdminAnalytics />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/settings"
            element={
              <ProtectedRoute>
                <AdminSettings />
              </ProtectedRoute>
            }
          />
        </Routes>
        </LanguageProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
