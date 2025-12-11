# Digital Health Platform - Registration System

## Overview

The Digital Health Platform now includes a comprehensive **multi-step registration system** that supports four user types with OTP verification via phone and email.

## Features

### ✅ User Types Supported
1. **Clinics / Hospitals** - Full healthcare facility registration
   - Clinic name and location
   - Admin/contact person details
   - Email-based verification (preferred for enterprises)
   - Creates clinic record automatically

2. **Patients** - Individual patient registration
   - Simple registration with phone verification
   - Quick onboarding to patient portal
   - Name and phone number required

3. **Healthcare Staff** - Medical professionals registration
   - Doctor/Clinician
   - Nurse
   - Pharmacist
   - Email verification for formal registration
   - Role-based access control

4. **Ministry / NGO** - Government and organization accounts
   - Email-based verification
   - Access to national analytics dashboard
   - Compliance reporting capabilities

### ✅ Multi-Channel OTP Verification
- **Phone (SMS)**: Real-time 6-digit code via SMS (mock SMS provider included)
- **Email**: 6-digit code sent to email (mock email logger included)
- **5-minute TTL**: OTP codes expire after 5 minutes
- **Automatic user creation**: Users created after successful OTP verification

### ✅ User Experience Flow
1. **User Type Selection** → 2. **Contact Method Choice** → 3. **Form Submission** → 4. **OTP Verification** → 5. **Redirect to Login**

## File Structure

```
frontend/
├── src/
│   ├── pages/
│   │   ├── RegisterPage.jsx          # Main registration component
│   │   ├── HomePage.jsx              # Updated with "Get Started" button
│   │   └── LoginPage.jsx             # Updated with "Sign up" link
│   └── styles/
│       └── Register.css              # Registration styling
│
backend/
├── routes/
│   └── auth.js                       # New registration endpoints
├── utils/
│   └── email.js                      # Email OTP service (mock)
└── db.js                             # Database with expanded schema
```

## New API Endpoints

### Request OTP via Phone
```
POST /auth/request-otp
Content-Type: application/json

{
  "phone": "+2327777778"
}

Response:
{
  "ok": true,
  "message": "OTP sent (mock)",
  "code": "123456"  // for testing
}
```

### Request OTP via Email
```
POST /auth/request-email-otp
Content-Type: application/json

{
  "email": "clinic@hope.sl"
}

Response:
{
  "ok": true,
  "message": "OTP sent to email (mock)",
  "code": "123456"  // for testing
}
```

### Verify Phone OTP & Create User
```
POST /auth/verify-otp
Content-Type: application/json

{
  "phone": "+2327777778",
  "code": "123456",
  "name": "Dr. Ahmed Hassan",
  "userType": "clinic" | "patient" | "staff" | "ministry",
  "role": "clinician" | "nurse" | "pharmacist",        # for staff only
  "clinicName": "Hope Medical Center",                  # for clinic only
  "clinicLocation": "Freetown"                          # for clinic only
}

Response:
{
  "ok": true,
  "token": "eyJhbGc...",
  "user": {
    "id": "unique-id",
    "phone": "+2327777778",
    "name": "Dr. Ahmed Hassan",
    "role": "clinician",
    "userType": "clinic",
    "clinicId": "clinic-id",
    "createdAt": 1700000000000
  }
}
```

### Verify Email OTP & Create User
```
POST /auth/verify-email-otp
Content-Type: application/json

{
  "email": "clinic@hope.sl",
  "code": "123456",
  "name": "Hope Medical Center",
  "userType": "clinic" | "patient" | "staff" | "ministry",
  "role": "clinician",
  "clinicName": "Hope Medical Center",
  "clinicLocation": "Freetown"
}

Response: (same as verify-otp)
```

## Database Schema Updates

### Users Table (Expanded)
```javascript
{
  id: "unique-id",
  phone: "+2327777778",          // optional
  email: "user@example.com",     // optional
  name: "User Name",
  role: "patient|clinician|nurse|pharmacist|admin",
  userType: "clinic|patient|staff|ministry",
  clinicId: "clinic-id",         // if clinic admin
  createdAt: 1700000000000,
  updatedAt: 1700000000000
}
```

### OTP Table (New)
```javascript
{
  id: "unique-id",
  phone: "+2327777778",          // for phone-based OTP
  email: "user@example.com",     // for email-based OTP
  code: "123456",
  createdAt: 1700000000000
  // OTP automatically expires after 5 minutes
}
```

### Audit Logs (Enhanced)
```javascript
{
  id: "unique-id",
  action: "User registered as clinic",
  userId: "user-id",
  createdAt: 1700000000000
}
```

## Testing the Registration System

### Quick Test - Clinic Registration via Email
1. Navigate to `http://localhost:5174/register`
2. Click "Clinic / Hospital" card
3. Select "Verify via Email"
4. Fill in:
   - Full Name: "Hope Hospital Admin"
   - Email: "admin@hopehospital.sl"
   - Clinic Name: "Hope Hospital"
   - Location: "Freetown, Leone"
5. Click "Send OTP & Continue"
6. Check browser console for OTP code (or check `backend/email.log`)
7. Enter OTP code (6 digits)
8. Click "Verify & Create Account"
9. Should redirect to login page

### Quick Test - Patient Registration via Phone
1. Navigate to `http://localhost:5174/register`
2. Click "Patient" card
3. Select "Verify via Phone"
4. Fill in:
   - Full Name: "Ahmed Hassan"
   - Phone: "+232-patient-test"
5. Click "Send OTP & Continue"
6. Check browser console for OTP code (or check `backend/sms.log`)
7. Enter OTP code
8. Click "Verify & Create Account"
9. Should redirect to login page

### Log Files
- **SMS log**: `backend/sms.log` (phone OTP messages)
- **Email log**: `backend/email.log` (email OTP messages)

## Frontend Navigation

### Home Page (Updated)
- "Get Started - Sign Up" button (primary) → `/register`
- "Clinic Admin Login" button (secondary) → `/login/clinic`
- "Patient Portal" button (outline) → `/login/patient`

### Login Pages (Updated)
- Footer now includes "Sign up here" link → `/register`

### Registration Page (New)
- Step 1: User type selector (4 cards)
- Step 2: Contact method (phone or email radio buttons)
- Step 3: Registration form (dynamic based on user type)
- Step 4: OTP verification (single 6-digit input)
- Footer: Link back to login page

## Integration with Existing Auth Flow

1. **Registration** → New user completes registration form + OTP verification
2. **Auto-creation** → User record + audit log created automatically
3. **Token Generation** → JWT token issued immediately after OTP verification
4. **Redirect to Login** → User redirected to `/login/clinic` (auto-filled with phone/email)
5. **Dashboard Access** → User can now access protected clinic/ministry dashboard

## Production Considerations

### Email Service
- Current: Mock service (logs to file)
- Production: Replace with:
  - **nodemailer** (Gmail, Office365, custom SMTP)
  - **SendGrid** (recommended for scale)
  - **AWS SES** (if running on AWS)

```javascript
// Example: Configure nodemailer for production
const nodemailer = require('nodemailer')
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
})
```

### SMS Service
- Current: Mock service (logs to file)
- Production: Replace with:
  - **Africas Talking** (Sierra Leone support)
  - **Twilio** (international)
  - **Local telco HTTP API** (Orange SL, Airtel SL)

```javascript
// Example: Configure for local telco
async function sendSMS(phone, message) {
  const response = await fetch('https://telco-api.example.com/send', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${process.env.TELCO_API_KEY}` },
    body: JSON.stringify({ phone, message })
  })
  return response.json()
}
```

### Security
- [ ] Implement CAPTCHA on registration form (reCAPTCHA v3)
- [ ] Add rate limiting on OTP requests (max 3 per phone/email per hour)
- [ ] Hash and salt OTP codes before storing
- [ ] Implement phone/email verification status in user model
- [ ] Add two-factor authentication option for clinic admins
- [ ] Log all registration attempts (success and failures)

### Data Validation
- [ ] Phone number format validation (Sierra Leone +232 format)
- [ ] Email domain whitelist for enterprise registrations
- [ ] Clinic name uniqueness check
- [ ] Prevent duplicate registrations (email/phone)

### Monitoring
- [ ] Track registration funnel (started → OTP sent → verified → created)
- [ ] Monitor failed OTP verification attempts
- [ ] Alert on bulk registration patterns (potential abuse)
- [ ] Dashboard metric: registrations per day/type

## Troubleshooting

### "Unable to connect to backend"
- Ensure backend is running: `cd backend && node index.js`
- Check port 4000 is available: `netstat -ano | Select-String "4000"`
- Verify CORS is enabled in `backend/index.js`

### "OTP not received"
- Check mock logs:
  - SMS: `cat backend/sms.log`
  - Email: `cat backend/email.log`
- Verify OTP code in browser Network tab (API response)
- Check OTP hasn't expired (5-minute TTL)

### "Registration form not rendering"
- Clear browser cache (Ctrl+Shift+Delete)
- Check console for JavaScript errors
- Verify `RegisterPage.jsx` and `Register.css` are loaded
- Check Vite dev server is running: `npm run dev`

### User created but can't login
- Verify user exists: Check `backend/database/db.json` for users array
- Check JWT token was issued: Look for token in login response
- Clear localStorage and retry: `localStorage.clear()`
- Ensure user token hasn't expired (7-day expiry)

## Next Steps

1. **Email Service Integration** - Replace mock email with real SMTP
2. **SMS Service Integration** - Connect to Africas Talking or local telco
3. **Phone Number Validation** - Verify Sierra Leone phone format
4. **Clinic Verification** - Admin approval workflow before activation
5. **User Profile Management** - Allow users to update registration details
6. **Password Recovery** - Implement forgot password via OTP
7. **Two-Factor Authentication** - Optional 2FA for clinics/admins
8. **Bulk User Import** - CSV import for clinic staff registration

## Success Metrics

After launching registration:
- Track registration completion rate (started → verified)
- Monitor time-to-verify (OTP request → verification)
- Identify drop-off points in funnel
- Track user engagement post-registration
- Measure clinic admin vs patient registration ratio

---

**Version**: 1.0.0  
**Last Updated**: November 2024  
**Status**: MVP Complete ✅
