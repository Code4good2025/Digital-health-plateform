# 🏥 OTP Setup - Quick Start Guide

## ✅ Current Status
- ✅ Backend running on `http://localhost:4000` with real OTP integration
- ✅ Frontend running on `http://localhost:5173`
- ✅ Email service ready (nodemailer + Gmail)
- ✅ SMS service ready (Twilio)
- ✅ Development mode: logs OTP to console if credentials not configured

---

## 📧 OPTION 1: Gmail Email Setup (5 minutes)

### Step 1: Create a Gmail App Password
1. Go to: https://myaccount.google.com/security
2. Click **2-Step Verification** (enable if not already on)
3. Go to: https://myaccount.google.com/apppasswords
4. Select:
   - App: **Mail**
   - Device: **Windows Computer**
5. **Copy** the 16-character password generated

### Step 2: Update `.env` file
```bash
# File: C:\digital-health-platform\frontend\backend\.env

EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=xxxx xxxx xxxx xxxx
```

**Example:**
```
EMAIL_SERVICE=gmail
EMAIL_USER=myhealth@gmail.com
EMAIL_PASS=abcd efgh ijkl mnop
```

### Step 3: Restart Backend
```powershell
# Stop: Ctrl+C in terminal
# Start: node index.js
```

### Step 4: Test Registration
1. Go to http://localhost:5173/register
2. Select: **Patient** → Next
3. Select: **Email** (Email method)
4. Enter your email
5. Check your inbox for OTP ✅

---

## 📱 OPTION 2: Twilio SMS Setup (5 minutes)

### Step 1: Create Twilio Account
1. Go to: https://www.twilio.com/console
2. Sign up and verify your phone
3. Create project: "Digital Health Platform"

### Step 2: Get Your Credentials
1. **Account SID**: Dashboard → Copy from "Account SID"
2. **Auth Token**: Dashboard → Copy from "Auth Token"  
3. **Phone Number**: Buy trial number (free for testing)
   - Dashboard → Phone Numbers → Get a Number
   - Select country: **Sierra Leone (+232)** (or your region)
   - Copy the number

### Step 3: Update `.env` file
```bash
# File: C:\digital-health-platform\frontend\backend\.env

TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=your-auth-token-here
TWILIO_PHONE_NUMBER=+1234567890
```

**Example:**
```
TWILIO_ACCOUNT_SID=AC123456789abcdef123456789abcdef
TWILIO_AUTH_TOKEN=abc123def456ghi789jkl012mno345pq
TWILIO_PHONE_NUMBER=+1234567890
```

### Step 4: Restart Backend
```powershell
# Stop: Ctrl+C in terminal
# Start: node index.js
```

### Step 5: Test Registration
1. Go to http://localhost:5173/register
2. Select: **Patient** → Next
3. Select: **Phone** (SMS method)
4. Enter phone: **+232 XXXXXXXXX**
5. Check SMS for OTP ✅

---

## 🧪 Development Mode (No Credentials)

If you don't have Gmail or Twilio yet, the system works in **dev mode**:

### How It Works:
```
Backend Console Output:
⚠️  Email credentials not configured in .env file
📝 [DEV MODE] Email would be sent to: user@example.com
📝 [DEV MODE] Message: Your DHP OTP code is 123456. This code expires in 5 minutes.
```

### For Development Testing:
1. Complete registration with **any email/phone**
2. **Check backend console** for the OTP code
3. Enter that code in the frontend
4. **Registration completes successfully!** ✅

### Why Dev Mode Works:
- Perfect for development & testing
- No external service costs
- Complete OTP flow verification
- Switch to real SMS/Email anytime

---

## 📋 Complete `.env` Template

```bash
# Email Configuration (Gmail) - OPTIONAL
EMAIL_SERVICE=gmail
EMAIL_USER=
EMAIL_PASS=

# SMS Configuration (Twilio) - OPTIONAL  
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_PHONE_NUMBER=

# JWT Secret - REQUIRED
JWT_SECRET=change-me-jwt-secret-production

# Environment
NODE_ENV=development
```

---

## ✅ Testing Checklist

### Registration Flow
- [ ] **Patient Registration (Email)**
  - [ ] Select Patient → Email
  - [ ] Enter email address
  - [ ] Receive OTP (real or console)
  - [ ] Enter OTP code
  - [ ] Account created ✅

- [ ] **Patient Registration (SMS)**
  - [ ] Select Patient → Phone  
  - [ ] Enter phone +232XXXXXXXXX
  - [ ] Receive OTP (real or console)
  - [ ] Enter OTP code
  - [ ] Account created ✅

- [ ] **Clinic Registration (Email)**
  - [ ] Select Clinic → Email
  - [ ] Enter clinic info
  - [ ] Receive OTP
  - [ ] Enter OTP code
  - [ ] Clinic created ✅

### Login Flow
- [ ] **SMS Login**
  - [ ] Go to /login
  - [ ] Enter phone number
  - [ ] Receive OTP via SMS
  - [ ] Enter OTP code
  - [ ] Redirected to dashboard ✅

- [ ] **OTP Expiration**
  - [ ] Request OTP
  - [ ] Wait 5+ minutes
  - [ ] Error: "OTP has expired" ✅

---

## 🔒 Production Security Checklist

Before deploying to production:

- [ ] **Do NOT commit `.env` file**
  - Add to `.gitignore`
  - Use environment variables instead

- [ ] **Use strong JWT_SECRET**
  - Generate: `crypto.randomBytes(32).toString('hex')`
  - Never use default value

- [ ] **Gmail Security**
  - Use app-specific passwords (not main password)
  - Enable 2FA on Gmail account
  - Audit connected apps regularly

- [ ] **Twilio Security**
  - Use production credentials (not trial)
  - Enable request signing
  - Set up rate limiting

- [ ] **OTP Security**
  - Rate limit: Max 3 OTP requests per user per hour
  - Log all OTP verification attempts
  - Use HTTPS for all communications
  - Monitor failed OTP attempts

- [ ] **Backend Security**
  - Enable CORS restrictions
  - Add API authentication
  - Implement request logging
  - Set up error monitoring

---

## 🐛 Troubleshooting

### Email Not Received
```
Problem: Gmail OTP not arriving
Solution:
1. Check spam/junk folder
2. Verify EMAIL_USER and EMAIL_PASS in .env
3. Check backend console: [DEV MODE] output?
4. Check backend/email.log for errors
5. Ensure 2FA enabled on Gmail
6. Verify app password is exactly 16 chars
```

### SMS Not Received
```
Problem: Twilio SMS not arriving
Solution:
1. Verify phone format: +2327XXXXXXX (E.164)
2. Check backend console for Twilio errors
3. Not in Twilio trial? Upgrade account
4. Check Twilio Console → Phone Numbers → Settings
5. Check backend/sms.log for delivery status
```

### Backend Won't Start
```
Problem: "Cannot find module" errors
Solution:
1. npm install (in backend folder)
2. Ensure .env file exists
3. Check Node.js version: node --version (v14+)
```

### Frontend Blank/404
```
Problem: Frontend not loading
Solution:
1. Ctrl+C and restart: npm run dev
2. Check port 5173 available
3. Check browser console (F12) for errors
```

---

## 📚 Files Modified/Created

```
backend/
├── .env                 ← Configuration file (CREATE THIS!)
├── .env.example         ← Template reference
├── index.js            ← Already loads dotenv
├── utils/
│   ├── email.js        ← Updated for Gmail/Nodemailer
│   └── sms.js          ← Updated for Twilio
├── routes/
│   └── auth.js         ← Returns expiresAt (not code)
├── package.json        ← Added: nodemailer, twilio
└── OTP_SETUP.md        ← Detailed guide

frontend/
├── src/
│   ├── pages/
│   │   ├── RegisterPage.jsx    ← Added OTP timer
│   │   └── LoginPage.jsx       ← Added OTP timer, fixed ESLint
│   └── styles/
│       ├── Register.css        ← .otp-timer styling
│       └── Login.css           ← .otp-timer styling
```

---

## 🚀 Next Steps

1. **Choose your method:**
   - 🟢 Quick test? Use Development Mode
   - 📧 Email? Follow Gmail Setup
   - 📱 SMS? Follow Twilio Setup

2. **Update `.env` file** with your credentials (or leave blank for dev mode)

3. **Restart backend:**
   ```powershell
   # Stop current: Ctrl+C
   # Start new: node index.js
   ```

4. **Test registration flow**

5. **Check logs:**
   - Backend console: Real-time OTP delivery
   - `backend/email.log`: Email history
   - `backend/sms.log`: SMS history

---

## ✨ That's it!

Your OTP system is now ready. Users will:
1. **Register** with email or phone ✅
2. **Receive OTP** via email or SMS ✅  
3. **Verify code** (5-minute countdown) ✅
4. **Login successfully** ✅

Happy coding! 🎉
