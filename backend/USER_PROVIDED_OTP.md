# ✅ OTP Verification System - Uses User-Provided Contact Info

## 🎯 How It Works

The system uses **ONLY** the email or phone number that users provide during registration. No hardcoded values are used.

---

## 📊 User Journey

### Registration Form
```
User provides:
├── Name: John Doe (user types)
├── Email: john@example.com (user types)
├── Phone: +2327123456789 (user types)
└── Password: secure-password (user types)

↓

System uses exactly what user provided
```

### OTP Generation
```
User enters email: john@example.com
           ↓
Backend generates: 6-digit code (234567)
           ↓
OTP stored with: {email: "john@example.com", code: "234567"}
           ↓
OTP sent to: john@example.com (EXACT EMAIL USER PROVIDED)
```

### OTP Verification
```
User enters: 234567
       ↓
Backend verifies:
  ✓ Code matches (234567 = 234567)
  ✓ TTL valid (within 5 minutes)
  ✓ Email matches (john@example.com)
       ↓
Account created for: john@example.com
```

---

## 🔄 Complete User Registration Flow

### Step 1: Registration Page
```
URL: http://localhost:5173/register
User sees: Registration form
```

### Step 2: User Selects Account Type
```
Options:
- Patient
- Clinic
- Ministry (Staff)
```

### Step 3: User Selects Contact Method
```
Options:
- Email (verify via email OTP)
- Phone (verify via phone OTP)
```

### Step 4: User Fills Form
```
User enters (NOT predefined):
- Name: [user types their name]
- Email: [user types their email] OR
- Phone: [user types their phone]
- Password: [user types secure password]
- Clinic Name: [if clinic] (user types)
```

### Step 5: User Clicks "Request OTP"
```
Frontend sends to backend:
{
  "email": "john@example.com",  ← USER PROVIDED
  "name": "John Doe"             ← USER PROVIDED
}

OR

{
  "phone": "+2327123456789",     ← USER PROVIDED
  "name": "John Doe"             ← USER PROVIDED
}
```

### Step 6: Backend Generates OTP
```
Backend generates: 6-digit code (234567)

Backend stores:
{
  id: "unique-id",
  email: "john@example.com",     ← FROM USER INPUT
  code: "234567",
  createdAt: 1733591234567,
  expiresAt: 1733591534567
}

Backend sends to: john@example.com (USER'S EMAIL)
```

### Step 7: Backend Console Shows Code
```
===========================================================================
📧 OTP REQUESTED VIA EMAIL
===========================================================================
📨 Email: john@example.com          ← USER PROVIDED
🔐 OTP Code: 234567
===========================================================================
📌 CHECK CONSOLE ABOVE FOR OTP CODE
   The OTP code will be sent to: john@example.com
===========================================================================
```

### Step 8: User Receives OTP
```
Frontend: Countdown timer (5:00, 4:59, 4:58...)
Console: Shows "OTP Code: 234567"

User receives OTP in:
- Backend console (development)
- Or actual email inbox (with credentials)
- Or actual SMS inbox (with Twilio)
```

### Step 9: User Enters OTP Code
```
User copies: 234567
User pastes in: OTP input field
User clicks: Verify
```

### Step 10: Backend Verifies
```
Backend checks:
✓ Code matches: 234567 = 234567
✓ TTL valid: Less than 5 minutes
✓ Email matches: john@example.com (same as request)

Backend creates user:
{
  id: "user-123",
  email: "john@example.com",      ← FROM USER INPUT
  name: "John Doe",               ← FROM USER INPUT
  role: "patient",
  createdAt: 1733591234567
}
```

### Step 11: Success!
```
✅ Account created
✅ JWT token issued
✅ Auto OTP enabled (every 5 minutes)
✅ Redirected to dashboard
```

---

## 🔐 Security Flow

### Email Registration Example
```
Input Validation:
├── Email provided? ✓
├── Name provided? ✓
├── Password provided? ✓
└── Valid email format? ✓

OTP Generation:
├── Generate random 6-digit: 234567
├── Store with EMAIL: john@example.com (NOT hardcoded)
├── Set expiration: 5 minutes
└── Save to database

OTP Delivery:
├── Send to: john@example.com (ONLY what user provided)
├── Message: "Your DHP OTP code is 234567..."
└── Via: SMS or Email (user chose method)

Verification:
├── User enters code: 234567
├── Backend checks email: john@example.com (matches)
├── Backend checks code: 234567 (matches)
├── Backend checks TTL: < 5 minutes
└── ✅ Account verified
```

### Phone Registration Example
```
Input Validation:
├── Phone provided? ✓
├── Name provided? ✓
├── Password provided? ✓
└── Valid phone format? ✓ (E.164)

OTP Generation:
├── Generate random 6-digit: 567890
├── Store with PHONE: +2327123456789 (NOT hardcoded)
├── Set expiration: 5 minutes
└── Save to database

OTP Delivery:
├── Send to: +2327123456789 (ONLY what user provided)
├── Message: "Your DHP OTP code is 567890..."
└── Via: SMS or Email (user chose method)

Verification:
├── User enters code: 567890
├── Backend checks phone: +2327123456789 (matches)
├── Backend checks code: 567890 (matches)
├── Backend checks TTL: < 5 minutes
└── ✅ Account verified
```

---

## 📱 Multiple Users Test

### User 1: John (Email)
```
Registration:
  Name: John Doe
  Email: john@example.com
  Phone: (not used)
  Password: password123

OTP Sent to: john@example.com
OTP Code: 234567
```

### User 2: Jane (Phone)
```
Registration:
  Name: Jane Smith
  Email: (not used)
  Phone: +2327123456789
  Password: password456

OTP Sent to: +2327123456789
OTP Code: 654321
```

### User 3: Bob (Email)
```
Registration:
  Name: Bob Johnson
  Email: bob@example.com
  Phone: (not used)
  Password: password789

OTP Sent to: bob@example.com
OTP Code: 890123
```

**Each user receives OTP to their exact provided contact!**

---

## 🧪 Test Multiple Users Now

### User 1: Register with Email
```
1. Go to: http://localhost:5173/register
2. Click: Patient → Email
3. Fill:
   Name: Test User 1
   Email: test1@example.com
   Password: password1
4. Click: Request OTP
5. Backend shows: OTP for test1@example.com
6. Copy code and verify
7. ✅ User 1 created!
```

### User 2: Register with Different Email
```
1. Go to: http://localhost:5173/register
2. Click: Patient → Email
3. Fill:
   Name: Test User 2
   Email: test2@example.com
   Password: password2
4. Click: Request OTP
5. Backend shows: OTP for test2@example.com (DIFFERENT!)
6. Copy code and verify
7. ✅ User 2 created!
```

### User 3: Register with Phone
```
1. Go to: http://localhost:5173/register
2. Click: Patient → Phone
3. Fill:
   Name: Test User 3
   Phone: +2327123456789
   Password: password3
4. Click: Request OTP
5. Backend shows: OTP for +2327123456789
6. Copy code and verify
7. ✅ User 3 created!
```

---

## 📋 How System Ensures User-Provided Data

### Frontend (RegisterPage.jsx)
```javascript
// User types email
handleFormChange(e) {
  const { name, value } = e.target
  setFormData({ ...formData, [name]: value })
  // Stores: user.email = "john@example.com"
}

// User clicks "Request OTP"
const payload = {
  email: formData.email,  // ← EXACT USER INPUT
  name: formData.name     // ← EXACT USER INPUT
}

fetch('/auth/request-email-otp', {
  body: JSON.stringify(payload)
})
```

### Backend (auth.js)
```javascript
router.post('/request-email-otp', async (req, res) => {
  const { email } = req.body  // ← TAKES EMAIL FROM REQUEST
  
  const otp = {
    id: nanoid(),
    email: email,  // ← STORES EXACT EMAIL FROM USER
    code: code,
    expiresAt: expiresAt
  }
  
  db.get('otps').push(otp).write()
  await sendEmail(email, `Your DHP OTP code is ${code}...`)
  // ↑ SENDS TO EXACT EMAIL USER PROVIDED
})
```

---

## ✅ Verification

### No Hardcoded Values
```
✓ Name: User types → System uses
✓ Email: User types → System uses
✓ Phone: User types → System uses
✓ OTP Code: Random generated → System sends to user's contact
✓ Contact: User provides → System sends only there
```

### Each User Different
```
User 1 @ john@example.com → Gets OTP for john@example.com
User 2 @ jane@example.com → Gets OTP for jane@example.com
User 3 @ +232712345 → Gets OTP for +232712345

No sharing, no mixing!
```

---

## 🎯 Summary

**The system uses ONLY user-provided information:**

✅ User enters email → OTP sent to that email
✅ User enters phone → OTP sent to that phone
✅ User enters name → Account created with that name
✅ Each user independent → No predefined data
✅ Verification uses exact user data → Secure

**No hardcoded values anywhere!**

---

## 🚀 Ready to Test

Visit: **http://localhost:5173/register**

Register any user with any email/phone and OTP will be sent to exactly what they provide!
