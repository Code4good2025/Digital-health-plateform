# Digital Health Platform - OTP Setup Guide

## Overview
The OTP system now sends real SMS and Email messages to users' provided contact information. Users receive verification codes via their chosen channel (SMS or Email) and use them to verify their account.

## Setup Instructions

### 1. Gmail Configuration (for Email OTP)

#### Step 1: Enable 2-Factor Authentication on Gmail
1. Go to [Google Account Security](https://myaccount.google.com/security)
2. Enable 2-Step Verification if not already enabled
3. Go to [App Passwords](https://myaccount.google.com/apppasswords)
4. Select "Mail" and "Windows Computer" (or your device)
5. Copy the generated 16-character app password

#### Step 2: Update .env file
```bash
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-16-char-app-password
```

**Example:**
```
EMAIL_USER=healthplatform@gmail.com
EMAIL_PASS=abcd efgh ijkl mnop
```

### 2. Twilio Configuration (for SMS OTP)

#### Step 1: Create a Twilio Account
1. Go to [Twilio Console](https://www.twilio.com/console)
2. Sign up and verify your email and phone number
3. Create a new project named "Digital Health Platform"

#### Step 2: Get Your Credentials
1. Go to [Twilio Console Dashboard](https://www.twilio.com/console)
2. Copy your **Account SID** and **Auth Token**
3. Get a **Phone Number** (you can use trial number to start)

#### Step 3: Update .env file
```bash
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=your-auth-token-here
TWILIO_PHONE_NUMBER=+1234567890
```

**Example:**
```
TWILIO_ACCOUNT_SID=AC123456789abcdef123456789abcdef
TWILIO_AUTH_TOKEN=xxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_PHONE_NUMBER=+1234567890
```

### 3. Complete .env Configuration
```bash
# Email Configuration (Gmail)
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# SMS Configuration (Twilio)
TWILIO_ACCOUNT_SID=your-account-sid
TWILIO_AUTH_TOKEN=your-auth-token
TWILIO_PHONE_NUMBER=+1234567890

# JWT Secret
JWT_SECRET=your-secure-jwt-secret-change-this-in-production

# Environment
NODE_ENV=development
```

## How It Works

### Registration Flow
1. **User selects contact method**: SMS or Email
2. **User provides contact**: Phone number or email address
3. **System generates 6-digit OTP code**
4. **OTP sent via chosen method**:
   - SMS: Via Twilio to phone number
   - Email: Via Gmail to email address
5. **OTP expires in 5 minutes**
6. **User enters OTP** (countdown timer shows remaining time)
7. **Account created & JWT token issued**

### Login Flow
1. **User enters phone number**
2. **OTP sent via SMS** (Twilio)
3. **User receives SMS** with 6-digit code
4. **User enters code** (countdown timer shows remaining time)
5. **OTP verified & JWT token issued**
6. **User redirected to dashboard**

## Testing

### Development Mode (No Real Credentials)
If credentials are not configured, the system will log messages to console:
```
⚠️  Email credentials not configured in .env file
📝 [DEV MODE] Email would be sent to: user@example.com
📝 [DEV MODE] Message: Your DHP OTP code is 123456. This code expires in 5 minutes.
```

All OTP attempts are logged to:
- `backend/email.log` - Email OTP attempts
- `backend/sms.log` - SMS OTP attempts

### Testing with Real Credentials
1. Update `.env` with actual Gmail & Twilio credentials
2. Register with your actual email/phone
3. Check your inbox/SMS for the OTP code
4. Enter the code to complete registration

## OTP Expiration
- **Duration**: 5 minutes (300 seconds)
- **Format**: 6-digit numeric code
- **Message**: "Your DHP OTP code is 123456. This code expires in 5 minutes."
- **Frontend**: Countdown timer shows remaining time, turns red at < 1 minute

## Error Handling
- If email/SMS fails to send, system logs the error but allows retry
- Invalid OTP returns: "invalid otp"
- Expired OTP returns: "otp expired"
- User can request new OTP by returning to phone/email input step

## Security Notes
⚠️ **Important for Production:**
1. **Never commit .env file to git** - Add to `.gitignore`
2. Use strong, unique JWT_SECRET
3. Store credentials in secure environment variables
4. Use Gmail app-specific passwords, not main password
5. Enable HTTPS for all OTP communications
6. Consider rate limiting OTP requests (max 3 per hour per user)
7. Log all OTP verification attempts for audit trail

## Troubleshooting

### Email not received
- Check spam/junk folder
- Verify `EMAIL_USER` and `EMAIL_PASS` in .env
- Check `backend/email.log` for errors
- Ensure 2FA enabled on Gmail account
- Verify app-specific password is 16 characters

### SMS not received
- Verify phone number format: +2327XXXXXXX (E.164)
- Check `backend/sms.log` for Twilio errors
- Verify Twilio account is not in trial mode
- Check Twilio console for message delivery status
- Verify phone number is not in Twilio's blocklist

### Both working in dev mode
- Confirm credentials are configured in .env
- Restart backend server after .env changes
- Check console output for `✅` (success) vs `❌` (error)

## Fallback Strategy
If credentials are not available:
1. System runs in **development/test mode**
2. OTPs logged to console and files instead of sent
3. Perfect for development & testing before integration
4. Can test full registration/login flow without real SMS/Email

## Next Steps
1. Copy `.env.example` to `.env`
2. Add your Gmail & Twilio credentials
3. Restart backend: `npm start`
4. Test registration with real email/phone
5. Verify OTP received and login works
