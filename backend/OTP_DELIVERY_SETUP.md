# 🚀 OTP Delivery System - Complete Setup Guide

## Current Status

✅ **Backend**: Running on port 4000
✅ **Frontend**: Running on port 5173
✅ **Email Service**: Ready for configuration
✅ **SMS Service**: Ready for configuration (Twilio)

---

## 📧 Enable Email OTP Delivery (RECOMMENDED - 2 minutes)

### Quick Setup
```powershell
cd backend
node setup-email.js
```

Follow the interactive prompts to:
1. Choose email service (Gmail recommended)
2. Enter your Gmail address
3. Enter App Password (16 characters from Google Account)
4. Automatic connection test
5. Backend configuration saved

### Manual Setup

**Step 1: Get Gmail App Password**
1. Go to: https://myaccount.google.com/apppasswords
2. Enable 2-Factor Authentication first if needed
3. Select "Mail" → "Windows"
4. Click "Generate"
5. Copy the 16-character password

**Step 2: Edit `.env` File**

Open `backend/.env` and update:
```env
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=xxxx xxxx xxxx xxxx
```

**Step 3: Restart Backend**
```powershell
npm start
```

Expected output:
```
✅ Email service configured: gmail
   From: your-email@gmail.com
DHP backend running on port 4000
```

---

## 📱 Enable SMS OTP Delivery (Optional - 5 minutes)

### Quick Setup
```powershell
cd backend
node setup-twilio.js
```

Follow the interactive prompts to:
1. Enter Twilio Account SID (from console.twilio.com)
2. Enter Twilio Auth Token
3. Enter your Twilio Phone Number
4. Automatic connection test
5. Backend configuration saved

### Manual Setup

**Step 1: Get Twilio Credentials**
1. Go to: https://www.twilio.com/console
2. Sign up for free trial ($15 credit)
3. Verify your phone number
4. Copy Account SID (starts with AC)
5. Copy Auth Token
6. Get a Twilio Phone Number

**Step 2: Edit `.env` File**

Open `backend/.env` and update:
```env
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_PHONE_NUMBER=+1234567890
```

**Step 3: Restart Backend**
```powershell
npm start
```

Expected output:
```
✅ Twilio initialized successfully
   From: +1234567890
DHP backend running on port 4000
```

---

## 🧪 Test Email OTP Delivery

### Prerequisites
- Email credentials configured in `.env`
- Backend running (`npm start`)
- Frontend running (`npm run dev`)

### Test Steps

1. **Open Registration Page**
   - URL: http://localhost:5173/register

2. **Register as Patient**
   - Click "Patient"
   - Select "Email" option
   - Fill in details:
     - Name: `John Doe`
     - Email: `your-email@gmail.com`
     - Password: `any-password`

3. **Request OTP**
   - Click "Request OTP"
   - Check your **email inbox** (1-5 seconds)
   - You will receive formatted HTML email with:
     - 🏥 Digital Health Platform header
     - Large 6-digit code
     - Security warnings
     - 5-minute expiration notice

4. **Verify Account**
   - Copy the 6-digit code from email
   - Paste in frontend form
   - Click "Verify"
   - Registration complete! ✅

---

## 📱 Test SMS OTP Delivery

### Prerequisites
- Twilio credentials configured in `.env`
- Active Twilio account with phone number
- Backend running (`npm start`)
- Frontend running (`npm run dev`)

### Test Steps

1. **Open Registration Page**
   - URL: http://localhost:5173/register

2. **Register as Patient**
   - Click "Patient"
   - Select "Phone" option
   - Fill in details:
     - Name: `Jane Doe`
     - Phone: `+2327123456789` (your actual number)
     - Password: `any-password`

3. **Request OTP**
   - Click "Request OTP"
   - Check your **phone SMS** (5-30 seconds)
   - You will receive SMS with format:
     ```
     Your DHP OTP code is 123456. This code expires in 5 minutes.
     ```

4. **Verify Account**
   - Copy the 6-digit code from SMS
   - Paste in frontend form
   - Click "Verify"
   - Registration complete! ✅

---

## 🔍 Monitor OTP Delivery

### Backend Console Output

**Email Request:**
```
============================================================
📧 EMAIL SENT SUCCESSFULLY
============================================================
📨 To: user@example.com
🔐 OTP Code: 123456
📝 Subject: Digital Health Platform - OTP Verification Code
📌 Message ID: <message-id>
============================================================
```

**SMS Request:**
```
============================================================
📱 SMS SENT (TEST MODE)
============================================================
📞 To: +2327123456789
📝 Message: Your DHP OTP code is 123456. This code expires in 5 minutes.
============================================================
```

### Check Logs

**Email Log:** `backend/email.log`
```powershell
Get-Content backend/email.log -Tail 50
```

**SMS Log:** `backend/sms.log`
```powershell
Get-Content backend/sms.log -Tail 50
```

---

## ⏱️ OTP Timing & Expiration

- **Generation:** Instant
- **Delivery:** 1-5 seconds (email), 5-30 seconds (SMS)
- **Expiration:** 5 minutes from generation
- **Frontend Display:** Countdown timer shows remaining time
- **Auto-expiration:** "OTP has expired. Please request a new one."

---

## 🔒 Security Features

✅ **Secure Code Generation**
- 6-digit random numeric codes
- Cryptographically generated
- No predictable patterns

✅ **Credential Protection**
- Stored in `.env` (not in code)
- Never logged in console
- Hidden in error messages

✅ **Rate Limiting Ready**
- Track OTP requests per user
- Max 3 requests per hour per user
- Backend enforces 5-minute TTL

✅ **Expiration Enforcement**
- Server-side validation
- Frontend countdown display
- Auto-clearing on expiration

---

## 🚨 Troubleshooting

### Email Not Received

**Check 1: Gmail App Password**
- Verify credentials in `.env`
- Check backend console for errors
- Gmail App Password is 16 characters with spaces

**Check 2: Backend Logs**
```powershell
Get-Content backend/email.log
```

**Check 3: 2-Factor Authentication**
- Must be enabled for Gmail App Passwords
- Go to: https://myaccount.google.com/security

**Check 4: Allow Less Secure Apps** (if using regular password)
- Go to: https://myaccount.google.com/lesssecureapps
- Toggle "On"

### SMS Not Received

**Check 1: Twilio Credentials**
- Verify Account SID starts with "AC"
- Verify Auth Token is 32+ characters
- Verify phone number starts with "+"

**Check 2: Phone Number Format**
- Must be E.164 format: +232XXXXXXXXX
- 15 digits maximum
- Must start with country code

**Check 3: Twilio Account**
- Verify account has active balance
- Check trial credit limit ($15 free)
- Verify phone number is verified

**Check 4: Backend Logs**
```powershell
Get-Content backend/sms.log
```

---

## 📋 Commands Reference

| Command | Purpose |
|---------|---------|
| `npm start` | Start backend |
| `npm run dev` | Start frontend |
| `node setup-email.js` | Configure email (interactive) |
| `node setup-twilio.js` | Configure SMS (interactive) |
| `Get-Content backend/email.log` | View email logs |
| `Get-Content backend/sms.log` | View SMS logs |

---

## 📱 Available Test Users

### After Email Setup

**Patient Registration:**
1. Go to: http://localhost:5173/register
2. Select: Patient → Email
3. Enter email and request OTP
4. Check inbox for 6-digit code

### After SMS Setup

**Patient Registration:**
1. Go to: http://localhost:5173/register
2. Select: Patient → Phone
3. Enter phone (+232...) and request OTP
4. Check SMS for 6-digit code

---

## ✅ Verification Checklist

- [ ] Backend running on port 4000
- [ ] Frontend running on port 5173
- [ ] Email credentials configured (or skip for dev mode)
- [ ] Twilio credentials configured (optional)
- [ ] Can request OTP via email/phone
- [ ] Receive OTP in 1-5 seconds
- [ ] Countdown timer displays on frontend
- [ ] Can verify and complete registration
- [ ] Logs show successful delivery

---

## 🎉 Success Indicators

**Email Setup Complete:**
```
✅ Email service configured: gmail
   From: your-email@gmail.com
```

**SMS Setup Complete:**
```
✅ Twilio initialized successfully
   From: +1234567890
```

**OTP Delivery Success:**
```
✅ EMAIL SENT SUCCESSFULLY / 📱 SMS SENT (TEST MODE)
```

**Registration Complete:**
```
✅ Account created
✅ Logged in with JWT token
✅ Redirected to dashboard
```

