# 📱 Twilio Configuration Guide for OTP

## Quick Start (3 Steps)

### Step 1: Create Twilio Account
1. Go to: https://www.twilio.com/console
2. Sign up (free trial: $15 credit)
3. Verify your phone number
4. Create project: "Digital Health Platform"

### Step 2: Get Credentials
```
Dashboard → Look for:
  ✓ Account SID (starts with AC)
  ✓ Auth Token (32+ character string)

Phone Numbers → Get Started:
  ✓ Select SMS capability
  ✓ Choose country (Sierra Leone: +232)
  ✓ Buy/claim phone number
  ✓ Copy number (+1234567890 format)
```

### Step 3: Configure Backend
```bash
# Option A: Interactive Setup
cd backend
node setup-twilio.js

# Option B: Manual .env Edit
nano .env

# Add:
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_PHONE_NUMBER=+1234567890

# Restart:
npm start
```

---

## Detailed Configuration

### Account SID Format
```
Correct:  ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
          ↑ Must start with AC
          ↑ 32 characters total

Wrong:    xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
          ↑ Missing AC prefix
```

### Auth Token Format
```
Correct:  32+ character string (copy full token)
          abc123def456ghi789jkl012mno345pq
          
Wrong:    partial token (< 32 characters)
```

### Phone Number Format (E.164)
```
Correct:  +1234567890
          ↑ Plus sign
          ↑ Country code (232 for Sierra Leone)
          ↑ Area code + local number
          
Wrong:    1234567890 (missing +)
          +232 XXXXXXX (space not allowed)
          +232-XXXXXXX (dashes not allowed)

Sierra Leone Examples:
  +2327XXXXXXX (mobile)
  +232XXXXXXX (without 7)
```

---

## Test Your Configuration

### Verify .env Setup
```bash
# Check if file exists and is readable
cat .env | grep TWILIO

# Should show:
# TWILIO_ACCOUNT_SID=ACxxx...
# TWILIO_AUTH_TOKEN=xxx...
# TWILIO_PHONE_NUMBER=+232...
```

### Check Backend Logs
```bash
# After starting: npm start

# Good log output:
✅ Twilio initialized successfully
   From: +1234567890

# Bad log output:
⚠️  Twilio initialization failed: accountSid must start with AC
⚠️  Twilio credentials not configured in .env
```

### Test OTP Delivery
```
1. Frontend: http://localhost:5173/register
2. Select: Patient → Phone
3. Enter phone: +2327XXXXXXX (your number)
4. Click: Request OTP
5. Check: Your SMS for code
6. Enter: Code in frontend
7. Result: ✅ Registration successful
```

---

## OTP Message Content

### Default Message
```
Your DHP OTP code is 123456. This code expires in 5 minutes.
```

### Character Limits
```
SMS Limit: 160 characters
Current:   ~60 characters
Available: 100+ characters for customization

Breakdown:
- Code: 6 chars
- "Your DHP OTP code is ": 20 chars
- "This code expires in 5 minutes": ~30 chars
- Space/punctuation: 4 chars
= 60 characters ✓
```

### Customizing Message
Edit `backend/routes/auth.js`:
```javascript
// Current message
const smsMessage = `Your DHP OTP code is ${code}. This code expires in 5 minutes.`

// Examples:
// Shorter:
const smsMessage = `DHP code: ${code} (5 min)`

// More friendly:
const smsMessage = `Welcome to Health Platform! Your verification code: ${code} Valid for 5 minutes.`

// Multiple languages (Krio):
const smsMessage = `Yuh Health Platform kod: ${code} (5 minit)`
```

---

## Cost Management

### Pricing
```
SMS to Sierra Leone (+232):
$0.0075 per message (varies by country)

Estimated costs:
- 1,000 OTPs/month = $7.50
- 10,000 OTPs/month = $75.00
- 100,000 OTPs/month = $750.00
```

### Rate Limiting (Best Practices)
```javascript
// Limit OTP requests per user per hour
Max 3 OTP requests per user per hour

// Limit by phone number
Max 5 OTP requests per phone per day

// Limit by IP
Max 10 OTP requests per IP per hour

// Implement CAPTCHA after:
3 failed OTP attempts
```

### Budget Alerts
```
Twilio Dashboard → Settings → Billing
- Set spending limit: $50/month (adjust as needed)
- Enable email alerts
- Monitor daily usage
- Review phone number costs
```

---

## Error Handling & Troubleshooting

### Common Errors

#### Error: "accountSid must start with AC"
```
Cause: Account SID format incorrect
Solution:
1. Check Twilio dashboard for Account SID
2. Must start with "AC"
3. Copy full 32-character string
4. Remove any spaces
5. Update .env and restart
```

#### Error: "Authentication failed"
```
Cause: Auth Token incorrect
Solution:
1. Go to: twilio.com/console
2. Look for "Auth Token"
3. Click "Show" to reveal full token
4. Copy complete token (32+ chars)
5. Paste in .env
6. Restart backend
```

#### Error: "Invalid phone number"
```
Cause: Phone format not E.164
Solution:
1. Must include + sign: +232XXXXXXX
2. Must include country code
3. No spaces or special chars
4. Tell users: "Enter phone with country code"
```

#### Error: "No pool members available"
```
Cause: Twilio API temporarily down
Solution:
1. System automatically retries (3x with backoff)
2. User sees: "SMS delivery temporarily unavailable"
3. User can try again
4. No need to restart
```

#### Error: "SMS not received"
```
Cause: Various possibilities
Solutions:
1. Check phone number format (E.164)
2. Verify phone number isn't blocked
3. Wait 5-30 seconds (network delay)
4. Check Twilio dashboard for delivery status
5. Try from different phone number
6. Check phone isn't in airplane mode
```

### Check Delivery Status

**Twilio Dashboard:**
```
1. Go to: https://www.twilio.com/console/sms/logs
2. View sent/failed messages
3. Click message for detailed status
4. Check error codes if failed
```

**Backend Logs:**
```
File: backend/sms.log
Shows all SMS attempts with:
- Timestamp
- Phone number
- Message
- SID (if successful)
- Status
- Error (if failed)
```

---

## Production Best Practices

### Security
- ✅ Keep .env private (add to .gitignore)
- ✅ Rotate Auth Token regularly
- ✅ Use environment variables in production
- ✅ Don't commit credentials to git
- ✅ Use HTTPS only
- ✅ Rate limit OTP requests
- ✅ Log all verification attempts

### Reliability
- ✅ Implement retry logic (3 attempts with backoff)
- ✅ Have fallback to email
- ✅ Monitor success rates
- ✅ Set up alerts for failures
- ✅ Test regularly

### Cost Management
- ✅ Set spending limits
- ✅ Monitor daily usage
- ✅ Review failed attempts
- ✅ Optimize message length
- ✅ Implement rate limiting

### Monitoring
- ✅ Track SMS delivery rate
- ✅ Monitor Twilio account health
- ✅ Alert on high failure rate
- ✅ Track user patterns
- ✅ Review costs weekly

---

## Advanced Configuration

### Custom SMS Template
Edit `backend/routes/auth.js`:
```javascript
const smsMessage = `
Your ${process.env.APP_NAME || 'DHP'} code: ${code}
Valid: 5 minutes
Never share this code
`
```

### Multiple Twilio Numbers
```javascript
// For different regions
const getTwilioNumber = (region) => {
  const numbers = {
    'sierra_leone': '+232...',
    'west_africa': '+234...',
    'default': process.env.TWILIO_PHONE_NUMBER
  }
  return numbers[region] || numbers.default
}
```

### SMS Analytics
```javascript
// Track delivery metrics
const metrics = {
  sent: 0,
  delivered: 0,
  failed: 0,
  bounced: 0,
  success_rate: 0
}
```

---

## Support & Help

### Twilio Resources
- Documentation: https://www.twilio.com/docs/sms
- Console: https://www.twilio.com/console
- Support: https://support.twilio.com

### Our Resources
- Setup Guide: backend/OTP_SETUP.md
- Quick Start: backend/QUICK_START.md
- Implementation: backend/IMPLEMENTATION_COMPLETE.md
- Config Helper: backend/utils/sms.js

---

## Checklist

- [ ] Twilio account created
- [ ] Account SID copied
- [ ] Auth Token copied
- [ ] Phone number obtained
- [ ] .env file updated
- [ ] Backend restarted
- [ ] SMS delivery tested
- [ ] OTP validation tested
- [ ] Cost monitoring enabled
- [ ] Rate limiting configured
- [ ] Error handling verified
- [ ] Logs reviewed
- [ ] Production deployment ready

---

## Next Steps

1. **Run setup helper:**
   ```bash
   cd backend
   node setup-twilio.js
   ```

2. **Or update manually:**
   ```bash
   # Edit .env with your credentials
   nano .env
   ```

3. **Restart backend:**
   ```bash
   npm start
   ```

4. **Test registration:**
   - Go to: http://localhost:5173/register
   - Select phone method
   - Request OTP
   - Check SMS

5. **Monitor costs:**
   - Twilio dashboard daily
   - Set spending limits
   - Review usage patterns

🎉 **You're ready to send OTP via SMS!**
