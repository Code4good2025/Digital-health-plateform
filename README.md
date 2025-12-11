# Digital Health Platform - Sierra Leone

> A comprehensive, secure healthcare digitization platform enabling clinics to manage patient records, appointments, telemedicine, and drug verification with low-bandwidth support.

## 🎯 Mission

Provide rural clinics and hospitals in Sierra Leone with affordable, accessible digital healthcare infrastructure to improve patient outcomes and support the public health system.

## ✨ Core Features

### Patient Management

- ✅ Digital patient records
- ✅ Patient search and filtering
- ✅ Medical history tracking
- ✅ Appointment booking
- ✅ SMS reminders

### Clinic Operations

- ✅ Staff management
- ✅ Queue/triage management
- ✅ Prescription management
- ✅ Drug inventory tracking
- ✅ QR-based drug verification
- ✅ Real-time analytics dashboard

### Telemedicine

- ✅ Video consultations
- ✅ Low-bandwidth support
- ✅ Secure connections
- ✅ Consultation recording
- ✅ Remote diagnosis

### Ministry/NGO Dashboard

- ✅ National health metrics
- ✅ Clinic network monitoring
- ✅ Telemedicine analytics
- ✅ Compliance reporting
- ✅ Clinic maps and locations

## 🚀 Registration System (NEW!)

Multi-step registration with dual-channel OTP verification:

### User Types

- **Clinics/Hospitals**: Full facility registration with location
- **Patients**: Personal account with phone verification
- **Healthcare Staff**: Doctor, nurse, pharmacist roles
- **Ministry/NGO**: Organization accounts with email verification

### OTP Channels

- **Phone**: 6-digit SMS codes (mock SMS provider, ready for telco)
- **Email**: 6-digit email codes (mock logger, ready for SMTP)

### Features

- 4-step registration flow with back navigation
- Dynamic forms based on user type
- Real-time form validation
- Auto-user creation with clinic records
- JWT token generation
- Automatic redirect to login

**Access**: `http://localhost:5174/register`

## 📱 User Dashboards

### Clinic Admin Dashboard

- KPI cards (patients, appointments, telemedicine, staff)
- Appointment trends chart
- Patient records table
- Staff management
- Drug inventory
- Alerts and notifications

**Access**: `http://localhost:5174/clinic` (protected)

### Ministry/NGO Dashboard

- National KPIs
- Clinic network map
- Patient trends
- Appointment metrics
- Drug analytics
- Telemedicine statistics
- Export reports

**Access**: `http://localhost:5174/ministry` (protected)

## 🔐 Authentication

### OTP Login (2-Step)

1. Enter phone number
2. Receive 6-digit OTP
3. Verify code
4. Receive JWT token
5. Access dashboard

### Supported Roles

- `patient` - Patient portal access
- `clinician` - Clinic admin dashboard
- `nurse` - Staff portal
- `pharmacist` - Drug management
- `admin` - Full system access
- `ministry` - Ministry dashboard

## 🛠 Tech Stack

### Frontend
- **React** 19.2.0
- **Vite** 7.2.5 (rolldown)
- **React Router** 6.20.0
- **CSS3** (Grid, Flexbox, Gradients)

### Backend
- **Node.js** 24.11.1
- **Express** 4.18.2
- **JWT** (authentication)
- **bcryptjs** (password hashing)
- **nanoid** (UUID generation)
- **lowdb** 1.0.0 (file-based database)

### Services
- **QR Code** verification
- **SMS** (mock provider)
- **Email** (mock logger)

## 📁 Project Structure

```
digital-health-platform/frontend/
├── src/
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── RegisterPage.jsx (NEW)
│   │   ├── LoginPage.jsx
│   │   ├── ClinicAdminDashboard.jsx
│   │   └── MinistryDashboard.jsx
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Sidebar.jsx
│   │   ├── KpiCards.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── Alerts.jsx
│   │   ├── Tables.jsx
│   │   └── Charts.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── styles/
│   │   ├── Home.css
│   │   ├── Register.css (NEW)
│   │   ├── Login.css
│   │   └── Dashboard.css
│   └── App.jsx
├── backend/
│   ├── routes/
│   │   ├── auth.js (registration endpoints)
│   │   ├── patients.js
│   │   ├── appointments.js
│   │   ├── clinics.js
│   │   ├── patientRecords.js
│   │   └── teleConsultations.js
│   ├── utils/
│   │   ├── sms.js
│   │   ├── email.js (NEW)
│   │   └── qr.js
│   ├── index.js
│   ├── db.js
│   └── package.json
├── QUICKSTART.md (quick setup guide)
├── REGISTRATION.md (registration API docs)
├── IMPLEMENTATION_SUMMARY.md (dev notes)
├── DESIGN.md (architecture)
└── README.md (this file)
```

## 🚀 Quick Start

### Prerequisites
- Node.js v18+
- npm v9+

### Installation

```bash
# Backend
cd backend
npm install

# Frontend
cd ..
npm install
```

## 💡 Copilot Prompts (Vibe Coding)

To speed up development and get consistent, production-ready code from GitHub Copilot or similar AI assistants, see `VIBE_CODING_PROMPTS.md` for a curated list of prompts covering frontend, backend, UI/UX, database, API, and animations.

Usage:
- Open `VIBE_CODING_PROMPTS.md` and copy prompts relevant to the task.
- Provide the prompt inside your Copilot or AI assistant prompt box while editing the related files.
- Prefer prompts that include file paths and expected output (component name, styles, tests).

File: `VIBE_CODING_PROMPTS.md` — contains realistic prompts for Tailwind layouts, Express routes, Mongoose schemas, WebRTC setups, Chart.js charts, and more.

### Running

```bash
# Terminal 1: Backend
cd backend
node index.js
# Output: DHP backend running on port 4000

# Terminal 2: Frontend
npm run dev
# Output: VITE ready on http://localhost:5174
```

### Access

| Page | URL |
|------|-----|
| Home | http://localhost:5174 |
| Register | http://localhost:5174/register |
| Clinic Login | http://localhost:5174/login/clinic |
| Patient Login | http://localhost:5174/login/patient |
| Ministry Login | http://localhost:5174/login/ministry |

## 🧪 Testing Registration

### Clinic Registration (Email OTP)
1. Go to `/register`
2. Click "Clinic / Hospital"
3. Select "Verify via Email"
4. Fill form and click "Send OTP"
5. Get code from `backend/email.log`
6. Enter code and verify
7. Redirect to login page ✅

### Patient Registration (Phone OTP)
1. Go to `/register`
2. Click "Patient"
3. Select "Verify via Phone"
4. Fill form and click "Send OTP"
5. Get code from `backend/sms.log`
6. Enter code and verify
7. Redirect to login page ✅

### Quick Clinic Dashboard Access
```
Phone: +2327777777
(Pre-registered admin user)
```

## 📚 Documentation

- **QUICKSTART.md** - 13-step setup and testing guide
- **REGISTRATION.md** - Complete API documentation
- **IMPLEMENTATION_SUMMARY.md** - Development notes
- **DESIGN.md** - System architecture

## 🔑 API Endpoints

### Authentication
- `POST /auth/request-otp` - Send phone OTP
- `POST /auth/request-email-otp` - Send email OTP (NEW)
- `POST /auth/verify-otp` - Verify phone + create user
- `POST /auth/verify-email-otp` - Verify email + create user (NEW)

### Patients
- `GET /patients` - List all patients
- `POST /patients` - Create patient
- `GET /patients/:id` - Get patient details
- `PUT /patients/:id` - Update patient

### Clinics
- `GET /clinics` - List clinics
- `POST /clinics` - Create clinic
- `GET /clinics/:id` - Get clinic details

### More endpoints documented in [REGISTRATION.md](./REGISTRATION.md)

## 🎨 Design System

### Colors
- **Primary Blue**: #2a5298
- **Dark Blue**: #1e3c72
- **Accent Green**: #00a86b
- **Light Gray**: #f5f5f5

### Responsive Breakpoints
- **Mobile**: < 480px
- **Tablet**: 480px - 768px
- **Desktop**: > 768px

## ⚙️ Configuration

### Environment Variables (Backend)
```env
JWT_SECRET=your-secret-key
NODE_ENV=development
PORT=4000
```

### Database
- File-based: `backend/database.json`
- Schema: lowdb with auto-initialization
- Seeded admin user on first run

## 🔒 Security Features

- ✅ JWT token authentication (7-day expiry)
- ✅ OTP-based registration (5-minute TTL)
- ✅ Password hashing (bcryptjs)
- ✅ CORS protection
- ✅ Protected routes
- ✅ Audit logging
- ✅ Error handling (no sensitive info leaks)

## 📊 Current Status

### MVP Complete ✅
- Backend API scaffold
- Database schema
- Frontend dashboards
- OTP authentication
- Registration system
- Protected routes
- Documentation

### In Production Roadmap
- Real SMS service (Africas Talking/Twilio)
- Real email service (SendGrid/nodemailer)
- Phone validation (Sierra Leone format)
- Clinic verification workflow
- Two-factor authentication
- Mobile app (React Native)

## 🐛 Troubleshooting

### Backend won't start
```bash
# Check port 4000
netstat -ano | Select-String "4000"
# Kill process if needed, then restart
```

### Frontend won't load
```bash
# Clear cache and reinstall
npm cache clean --force
rm -r node_modules package-lock.json
npm install
npm run dev
```

### OTP not working
```bash
# Check logs
Get-Content backend/sms.log -Tail 5
Get-Content backend/email.log -Tail 5
```

## 📞 Support

For issues or questions:
1. Check logs: `sms.log`, `email.log`, browser console
2. Review [REGISTRATION.md](./REGISTRATION.md) for API docs
3. Review [QUICKSTART.md](./QUICKSTART.md) for setup
4. Check [DESIGN.md](./DESIGN.md) for architecture

## 📄 License

MIT License - Open source for Sierra Leone public health

## 👥 Contributors

Digital Health Platform Team  
November 2024

---

**Version**: 1.0.0 MVP  
**Status**: Registration System Complete ✅  
**Next**: Production integrations (SMS, Email, DB migration)

