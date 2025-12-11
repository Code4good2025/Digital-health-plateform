// Barrel export file for all new advanced components
// Import and re-export from this file for cleaner imports throughout the app

// Animation utilities
export { 
  fadeInVariants,
  slideInVariants,
  scaleUpVariants,
  staggerContainer,
  pulseVariants,
  shimmerVariants,
  hoverGlowEffect,
  loadingBarVariants,
  animateStatsCardGSAP,
  animateHoverGlow,
  removeHoverGlow,
  startLoadingAnimation,
  stopLoadingAnimation,
  pageTransitionDelay,
  transitionPages,
  smoothScroll
} from '@/utils/animations';

// Chart components
export {
  HealthMetricsChart,
  BloodPressureChart,
  HeartRateChart,
  AppointmentTrendsChart,
  PrescriptionChart,
  DiseaseDistributionChart
} from '@/components/Charts';

// Form components
export {
  PatientRegistrationForm,
  AppointmentBookingForm,
  PasswordStrengthMeter,
  LoginForm
} from '@/components/Forms';

// Table components
export {
  AppointmentsTable,
  MedicalRecordsTable,
  PrescriptionTable
} from '@/components/Tables';

// Modal and UI components
export {
  AddAppointmentModal,
  DispensePrescriptionModal,
  TabNavigation,
  CollapsibleSection,
  LoadingSpinner,
  AlertBox,
  StatCard
} from '@/components/Modals';

// Video consultation
export {
  VideoConsultation,
  VideoConsultationModal
} from '@/components/VideoConsultation';

// Real-time chat
export {
  ChatComponent,
  ChatRoomComponent
} from '@/components/Chat';

/**
 * Quick Reference Guide:
 * 
 * ANIMATIONS
 * import { fadeInVariants, slideInVariants } from '@/index'
 * 
 * CHARTS
 * import { HealthMetricsChart, BloodPressureChart } from '@/index'
 * 
 * FORMS
 * import { PatientRegistrationForm, AppointmentBookingForm } from '@/index'
 * 
 * TABLES
 * import { AppointmentsTable, MedicalRecordsTable } from '@/index'
 * 
 * UI COMPONENTS
 * import { AddAppointmentModal, StatCard, AlertBox } from '@/index'
 * 
 * VIDEO & CHAT
 * import { VideoConsultation, ChatComponent } from '@/index'
 */
