# 🚀 Twilio Setup - Step by Step

## Summary
This guide walks you through setting up **Twilio** to send real SMS OTP codes to users' phones during registration and login.

**Time Required:** 5-10 minutes

---

## Step 1: Create Twilio Account

### 1.1 Go to Twilio Console
```
URL: https://www.twilio.com/console
```

### 1.2 Sign Up
- Click: "Sign Up" (top right)
- Enter: Email, password, country
- Click: "Create account"
- **Verify email** (check inbox for verification link)

### 1.3 Phone Verification
- Twilio will ask for phone number
- Enter: Your phone number with country code
- Select: SMS
- Enter: Verification code you receive
- **Account created!** ✅

---

## Step 2: Get Your Credentials

### 2.1 Go to Dashboard
```
URL: https://www.twilio.com/console
```

### 2.2 Copy Account SID
```
Location: Top of page
Label: "Account SID"
Format: ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxx (must start with AC)

✓ Click to copy
✓ Paste somewhere safe (password manager, notes)
```

**Example:**
```
AC12345678901234567890123456789
```

### 2.3 Copy Auth Token
```
Location: Next to Account SID
Label: "Auth Token"
Format: 32+ character string

⚠️ If you don't see it:
   → Click "Show" button to reveal
   → Full token length: ~32 characters

✓ Copy the entire string
✓ Keep it SECRET (like password)
```

**Example:**
```
abc123def456ghi789jkl012mno345pq
```

---

## Step 3: Get a Phone Number

### 3.1 Buy a Twilio Number
```
Menu (left side) → Phone Numbers → Get Started
```

### 3.2 Select Country & Capabilities
```
1. Select country: 
   - For Sierra Leone: Choose "Sierra Leone" or any country
   - For testing: Can use any country

2. Select capability: 
   ✓ SMS (required for OTP)
   ✓ Voice (optional)

3. Click: "Search"
```

### 3.3 Choose Number
```
Available numbers will appear like:
  +1 (415) 555-1234
  +1 (415) 555-5678
  
For Sierra Leone region, numbers start with +232:
  +232 7777 1234 (if available)

Click: One you like
Click: "Buy this number" or "Get a number"

Cost: Free trial or $1/month
```

### 3.4 Confirm Purchase
```
Review details
Click: "Setup phone number" or confirm
Your number is now ready!

Example of your number:
  +1234567890
```

---

## Step 4: Configure Backend

### Option A: Automatic Setup (Easiest)

```powershell
# Open PowerShell in backend folder
cd C:\digital-health-platform\frontend\backend

# Run setup script
node setup-twilio.js

# Follow prompts:
# 1. Press Enter to start
# 2. Paste Account SID (the one starting with AC)
# 3. Paste Auth Token (the long string)
# 4. Paste Phone Number (in format: +1234567890)
# 5. Script verifies and updates .env
```

### Option B: Manual Setup

**Step 1: Open .env file**
```powershell
# Using Visual Studio Code
code C:\digital-health-platform\frontend\backend\.env
```

**Step 2: Find Twilio section**
```
Look for:
TWILIO_ACCOUNT_SID=your-account-sid
TWILIO_AUTH_TOKEN=your-auth-token
TWILIO_PHONE_NUMBER=+1234567890
```

**Step 3: Replace with your credentials**
```
TWILIO_ACCOUNT_SID=AC123456789abcdef123456789abcdef
TWILIO_AUTH_TOKEN=abc123def456ghi789jkl012mno345pq
TWILIO_PHONE_NUMBER=+1234567890
```

**Step 4: Save file**
```
Ctrl+S (or File → Save)
```

---

## Step 5: Restart Backend

### Stop Current Backend
```powershell
# Press Ctrl+C in the terminal where backend is running
# You'll see: "^C"
```

### Start Backend Again
```powershell
cd C:\digital-health-platform\frontend\backend
npm start
```

### Check for Success
```
You should see:
✅ Twilio initialized successfully
   From: +1234567890

OR

✅ SMS sent to +2327XXXXXXX (SID: SMxxxxxxxxx)
```

---

## Step 6: Test OTP Delivery

### 6.1 Open Frontend
```
URL: http://localhost:5173
```

### 6.2 Go to Register
```
Click: "Sign up here" (or go to /register)
```

### 6.3 Select Patient & Phone
```
1. Click: "Patient" → Next
2. Click: "Phone" (SMS option)
3. Click: "Next"
```

### 6.4 Fill Form
```
Name: Your Name
Phone: +2327XXXXXXX (use your own number)
   
Note: Must start with +232 (Sierra Leone)
      Use full number with country code
```

### 6.5 Request OTP
```
Click: "Request OTP"

Backend will:
✓ Generate 6-digit code
✓ Send SMS via Twilio
✓ Show countdown timer
```

### 6.6 Check Your Phone
```
Wait 5-30 seconds
Check SMS inbox for message like:
"Your DHP OTP code is 123456. This code expires in 5 minutes."

If not received:
1. Check spam folder
2. Wait another 30 seconds
3. Check backend logs for errors
```

### 6.7 Enter Code
```
1. Copy code from SMS
2. Paste in frontend
3. Click: "Verify & Create Account"
4. Success: ✅ Account created!
```

---

## Troubleshooting

### Problem: "No SMS received"

**Check 1: Phone Number Format**
```
✗ Wrong: 07XXXXXXX
✗ Wrong: 2327XXXXXXX
✓ Correct: +2327XXXXXXX (must start with +)
```

**Check 2: Backend Logs**
```
Terminal where backend runs, look for:
✅ SMS sent to +232... (SUCCESS)
❌ Failed to send SMS... (FAILURE)

If failure, read error message
```

**Check 3: Twilio Dashboard**
```
1. Go to: https://www.twilio.com/console/sms/logs
2. Find your message
3. Check status: "delivered" or "failed"
4. Click for error details
```

**Check 4: Phone Issues**
```
✓ Phone is not in airplane mode
✓ Phone has SMS enabled
✓ Phone has network signal
✓ Try from different phone number
✓ Wait 5-10 minutes
```

### Problem: "Twilio initialization failed"

**Check: Credentials in .env**
```
1. Open: backend/.env
2. Find: TWILIO_ACCOUNT_SID=...
3. Verify: Must start with AC
4. Example: ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

If wrong or missing:
1. Go back to Twilio dashboard
2. Copy correct credentials
3. Update .env
4. Restart backend
```

### Problem: "Invalid phone number"

**Check Format:**
```
Must be E.164 format:
  + Country Code Area Code Number
  
Examples:
  ✓ +2327XXXXXXX (Sierra Leone)
  ✓ +2348XXXXXXX (Nigeria)
  ✓ +1234567890 (USA)
  
✗ Wrong: 07XXXXXXX (missing +232)
✗ Wrong: +232 7XXXXXXX (space not allowed)
✗ Wrong: +232-7-XXXXXXX (dashes not allowed)
```

### Problem: "SMS delivery temporarily unavailable"

```
This means Twilio API is temporarily down.
System automatically retries.

User should:
1. Wait 10 seconds
2. Try again
3. Or use email option instead
```

---

## Verification Checklist

- [ ] Twilio account created
- [ ] Email verified
- [ ] Phone number verified
- [ ] Account SID copied (starts with AC)
- [ ] Auth Token copied (32+ characters)
- [ ] Phone number obtained (format: +XXXXXXXXXXXXX)
- [ ] .env file updated with all three credentials
- [ ] Backend restarted (npm start)
- [ ] Backend shows: "✅ Twilio initialized successfully"
- [ ] Test SMS sent and received
- [ ] Frontend countdown timer shows
- [ ] OTP verification successful
- [ ] Account created and logged in

---

## What Happens Now

### User Registration Flow
```
1. User enters phone number (+2327XXXXXXX)
2. Clicks "Request OTP"
   ↓
3. Backend generates random 6-digit code
   ↓
4. Twilio sends SMS to user's phone
   ↓
5. User receives SMS with code
   ↓
6. User enters code in frontend
   ↓
7. Frontend shows countdown: "Expires in: 4:52"
   ↓
8. User clicks "Verify & Create Account"
   ↓
9. Backend verifies code matches and not expired
   ↓
10. Account created ✅
```

### SMS Message Content
```
"Your DHP OTP code is 123456. This code expires in 5 minutes."
```

---

## Important Security Notes

⚠️ **Protect Your Credentials:**
- Never share Auth Token
- Don't commit .env to git
- Use strong passwords
- Rotate credentials regularly

⚠️ **Cost Management:**
- SMS costs $0.0075 per message
- Set spending limit in Twilio dashboard
- Monitor usage daily
- Implement rate limiting (max 3 per user/hour)

---

## Next Steps

1. ✅ Follow steps 1-6 above
2. ✅ Test SMS delivery
3. ✅ Monitor Twilio dashboard for costs
4. ✅ Set up spending alerts
5. ✅ Document credentials securely
6. ✅ Ready for production!

---

## Support

**Having issues?**

1. Check backend logs:
   ```
   Terminal where backend runs
   Look for: ✅ or ❌ messages
   ```

2. Check Twilio dashboard:
   ```
   https://www.twilio.com/console/sms/logs
   ```

3. Read documentation:
   ```
   backend/TWILIO_CONFIG.md (detailed reference)
   backend/OTP_SETUP.md (technical guide)
   backend/QUICK_START.md (quick reference)
   ```

---

## 🎉 Success!

Your OTP system is now live and sending real SMS codes to users!

**Testing:**
- ✅ SMS delivery working
- ✅ Countdown timer visible
- ✅ Registration complete
- ✅ Login with OTP working

**You're ready for production!**
