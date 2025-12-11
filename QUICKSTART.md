# Digital Health Platform - Quick Start

## Prerequisites

- Node.js v18+ installed
- npm v9+
- Windows PowerShell 5.1 or higher

## 1️⃣ Installation

### Backend Setup

```powershell
cd C:\digital-health-platform\frontend\backend
npm install
```

### Frontend Setup

```powershell
cd C:\digital-health-platform\frontend
npm install
```

## 2️⃣ Running the Application

### Start Backend (in terminal 1)

```powershell
cd C:\digital-health-platform\frontend\backend
node index.js
```

Expected output:

```text
DHP backend running on port 4000
```

### Start Frontend (in terminal 2)

```powershell
cd C:\digital-health-platform\frontend
npm run dev
```

Expected output:

```text
VITE v7.2.5 ready in 245 ms

➜  Local:   http://localhost:5174/
➜  Press h + enter to show help
```

## 3️⃣ Access the Application

Open your browser and navigate to:

| Page | URL | Description |
|------|-----|-------------|
| Home | http://localhost:5174 | Landing page with features and CTAs |
| Register | http://localhost:5174/register | Multi-step registration (NEW!) |
| Clinic Login | http://localhost:5174/login/clinic | OTP login for clinic admins |
| Patient Login | http://localhost:5174/login/patient | OTP login for patients |
| Ministry Login | http://localhost:5174/login/ministry | OTP login for ministry staff |

## 4️⃣ Test the Registration System

### Option A: Register as Clinic (Email Verification)

1. Go to http://localhost:5174/register
2. Click **"Clinic / Hospital"** card
3. Select **"Verify via Email"**
4. Fill form:
   - Name: `Hope Hospital Admin`
   - Email: `admin@hopehospital.sl`
   - Clinic Name: `Hope Hospital`
   - Location: `Freetown`
5. Click **"Send OTP & Continue"**
6. Get OTP from `backend/email.log` file (last entry)
7. Enter 6-digit code
8. Click **"Verify & Create Account"**
9. Should redirect to Clinic Login page ✅

### Option B: Register as Patient (Phone Verification)

1. Go to http://localhost:5174/register
2. Click **"Patient"** card
3. Select **"Verify via Phone"**
4. Fill form:
   - Name: `Ahmed Hassan`
   - Phone: `+232-patient-test`
5. Click **"Send OTP & Continue"**
6. Get OTP from `backend/sms.log` file (last entry)
7. Enter 6-digit code
8. Click **"Verify & Create Account"**
9. Should redirect to Patient Login page ✅

### Option C: Test Clinic Dashboard (Fast Path)

1. Go to http://localhost:5174/login/clinic
2. Phone: `+2327777777` (pre-registered admin)
3. Click "Request OTP"
4. Get OTP from `backend/sms.log`
5. Enter OTP code
6. Click "Verify & Login"
7. Should see Clinic Admin Dashboard ✅

## 5️⃣ Checking OTP Codes

### View SMS OTP Codes
```powershell
Get-Content C:\digital-health-platform\frontend\backend\sms.log -Tail 5
```

Output example:
```
[2024-11-15T10:30:45.123Z] TO: +2327777778
MESSAGE: Your DHP OTP code is 654321
---
```

### View Email OTP Codes
```powershell
Get-Content C:\digital-health-platform\frontend\backend\email.log -Tail 5
```

## 6️⃣ Project Structure

```
digital-health-platform/frontend/
│
├── frontend/                          # React + Vite app
│   ├── src/
│   │   ├── pages/
│   │   │   ├── HomePage.jsx          # Landing page
│   │   │   ├── RegisterPage.jsx       # NEW: Multi-step registration
│   │   │   ├── LoginPage.jsx          # OTP login (updated)
│   │   │   ├── ClinicAdminDashboard.jsx
│   │   │   └── MinistryDashboard.jsx
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── KpiCards.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── ...
│   │   ├── context/
│   │   │   └── AuthContext.jsx        # Auth state management
│   │   ├── styles/
│   │   │   ├── Home.css
│   │   │   ├── Register.css           # NEW
│   │   │   ├── Login.css
│   │   │   └── Dashboard.css
│   │   └── App.jsx
│   ├── package.json
│   └── vite.config.js
│
├── backend/                           # Node.js + Express API
│   ├── routes/
│   │   ├── auth.js                   # NEW: Registration endpoints
│   │   ├── patients.js
│   │   ├── appointments.js
│   │   ├── clinics.js
│   │   ├── patientRecords.js
│   │   └── teleConsultations.js
│   ├── utils/
│   │   ├── sms.js                    # Mock SMS provider
│   │   ├── email.js                  # NEW: Mock email provider
│   │   └── qr.js
│   ├── index.js                       # Main server
│   ├── db.js                          # lowdb database
│   ├── package.json
│   └── database.json
│
├── DESIGN.md                          # System architecture
├── REGISTRATION.md                    # NEW: Registration docs
└── README.md
```

## 7️⃣ Key Features

### ✅ Complete
- User registration (4 user types: clinic, patient, staff, ministry)
- Multi-channel OTP (phone SMS + email)
- Authentication (JWT tokens)
- Protected routes
- Clinic admin dashboard (mock data)
- Ministry dashboard (mock data)
- Patient records & appointment management
- Telemedicine consultation endpoints

### 🔄 In Progress
- Real email service integration (mock to real SMTP)
- Real SMS service integration (mock to Africas Talking/Twilio)
- Phone number validation (Sierra Leone format)

### 📋 Planned
- Clinic verification workflow
- Two-factor authentication
- User profile management
- Bulk user import
- Password recovery
- Mobile app (React Native)

## 8️⃣ API Documentation

### Base URL
```
http://localhost:4000
```

### Authentication Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/auth/request-otp` | Send phone OTP |
| POST | `/auth/request-email-otp` | Send email OTP (NEW) |
| POST | `/auth/verify-otp` | Verify phone OTP + create user |
| POST | `/auth/verify-email-otp` | Verify email OTP + create user (NEW) |

### Patient Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/patients` | List all patients |
| POST | `/patients` | Create patient |
| GET | `/patients/:id` | Get patient details |
| PUT | `/patients/:id` | Update patient |

### Clinic Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/clinics` | List clinics |
| POST | `/clinics` | Create clinic |
| GET | `/clinics/:id` | Get clinic details |

### More endpoints in [REGISTRATION.md](./REGISTRATION.md) and [DESIGN.md](./DESIGN.md)

## 9️⃣ Troubleshooting

### Backend won't start
```powershell
# Check if port 4000 is in use
netstat -ano | Select-String "4000"

# If port is in use, kill the process (replace PID)
taskkill /PID 12345 /F

# Try starting again
node index.js
```

### Frontend won't load
```powershell
# Clear npm cache
npm cache clean --force

# Reinstall dependencies
rm -r node_modules package-lock.json
npm install

# Start dev server
npm run dev
```

### OTP not working
```powershell
# Check SMS log
Get-Content backend/sms.log -Tail 10

# Check Email log
Get-Content backend/email.log -Tail 10

# Restart backend
# Ctrl+C in backend terminal, then run: node index.js
```

### Database issues
```powershell
# Reset database (WARNING: deletes all data!)
rm backend/database.json
node index.js
# New database will be created with seeded admin user
```

## 🔟 Next Steps

1. **Test Registration**: Complete all 4 user type registrations
2. **Test Dashboard**: Login to clinic and ministry dashboards
3. **Test OTP Flow**: Verify phone and email OTP channels work
4. **Check Logs**: Review `sms.log` and `email.log` for OTP codes
5. **Review Code**: Check new files (`RegisterPage.jsx`, `Register.css`, auth endpoints)
6. **Configure Email**: Update `backend/utils/email.js` for real SMTP
7. **Configure SMS**: Update `backend/utils/sms.js` for real telco
8. **Deploy**: Prepare for production deployment

## 📞 Support

For issues or questions:
1. Check logs: `sms.log`, `email.log`, browser console
2. Review [REGISTRATION.md](./REGISTRATION.md) for detailed docs
3. Check [DESIGN.md](./DESIGN.md) for architecture
4. Review error messages in browser Network tab

---

**Last Updated**: November 2024  
**Version**: 1.0.0 - Registration MVP Complete ✅
