# 📧 Email OTP Setup Guide

## Quick Start (30 seconds)

1. **Get Gmail App Password:**
   - Go to: https://myaccount.google.com/apppasswords
   - Select "Mail" and "Windows"
   - Copy the 16-character password

2. **Run Setup Script:**
   ```powershell
   cd backend
   node setup-email.js
   ```

3. **Follow prompts** and restart backend

---

## Step-by-Step Gmail Setup

### Step 1: Enable 2-Factor Authentication
1. Go to: https://myaccount.google.com/security
2. Find "2-Step Verification" section
3. Click "Enable 2-Step Verification"
4. Follow Google's steps

### Step 2: Get App Password
1. Go to: https://myaccount.google.com/apppasswords
2. Select **"Mail"** from the first dropdown
3. Select **"Windows"** from the second dropdown
4. Click **Generate**
5. Copy the 16-character password (it will be formatted like: xxxx xxxx xxxx xxxx)

### Step 3: Update Backend Configuration
**Option A: Use Setup Script (Recommended)**
```powershell
cd backend
node setup-email.js
```

**Option B: Manual Edit**

Edit `backend/.env`:
```env
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=xxxx xxxx xxxx xxxx
```

(Paste the 16-character password - spaces are OK)

### Step 4: Restart Backend
```powershell
npm start
```

You should see:
```
✅ Email service configured: gmail
   From: your-email@gmail.com
```

---

## Alternative Email Services

### Outlook/Hotmail
```env
EMAIL_SERVICE=outlook
EMAIL_USER=your-email@outlook.com
EMAIL_PASS=your-password
```

### Yahoo Mail
```env
EMAIL_SERVICE=yahoo
EMAIL_USER=your-email@yahoo.com
EMAIL_PASS=your-app-password
```

### Custom SMTP Server
```env
EMAIL_SERVICE=your-service-name
EMAIL_USER=your-username
EMAIL_PASS=your-password
```

---

## Testing Email Delivery

1. **Go to**: http://localhost:5173/register
2. **Select**: Patient → Email
3. **Enter** your email address
4. **Click**: "Request OTP"
5. **Check backend console** for confirmation
6. **Check your email inbox** - OTP will arrive in 1-5 seconds

---

## Troubleshooting

### "Gmail login attempt blocked"
**Solution**: Use App Password instead of regular password
- Go to: https://myaccount.google.com/apppasswords
- Generate new App Password
- Update `.env` with the new password

### "Invalid login credentials"
**Solution**: 
1. Check `.env` file - no extra spaces
2. Copy-paste password again from Gmail
3. Make sure 2-Factor Authentication is enabled
4. Restart backend

### "Email address blocked"
**Solution**: 
1. Allow less secure apps: https://myaccount.google.com/lesssecureapps
2. Or use App Password method (better security)

### "Could not connect to mail server"
**Solution**: 
1. Check internet connection
2. Verify EMAIL_SERVICE is correct
3. Try a different email service
4. Check firewall settings

---

## Email Message Details

### What User Receives

**Subject:** Digital Health Platform - OTP Verification Code

**Body:** 
- Formatted HTML email with logo and styling
- 6-digit OTP code displayed prominently
- Security warnings
- 5-minute expiration notice
- Professional branding

### Example:
```
To: user@example.com
Code: 123456
Expires: 5 minutes
```

---

## Security Best Practices

✅ **Do:**
- Use Gmail App Password (more secure)
- Keep `.env` file in `.gitignore`
- Use different passwords for different services
- Monitor email delivery logs in `backend/email.log`

❌ **Don't:**
- Use main Gmail password
- Commit `.env` to git
- Share credentials in messages
- Use the same password on multiple sites

---

## Monitoring Logs

Check email delivery logs:
```powershell
# View email.log file
Get-Content backend/email.log -Tail 50

# Or in VS Code: Open backend/email.log
```

Each email logs:
- Timestamp
- Recipient email
- Message content
- Success/error status

---

## Performance Notes

- **Delivery Speed**: 1-5 seconds typically
- **Rate Limiting**: Gmail allows ~500 emails/day free
- **Bounce Rate**: If inbox full, email bounces (monitor logs)
- **Retry**: Automatic retry on failure

---

## Production Deployment

For production (many users):

1. **Use Dedicated Email Service:**
   - SendGrid
   - AWS SES
   - MailChimp
   - Twilio SendGrid

2. **Or Upgrade Gmail:**
   - Implement queuing
   - Monitor delivery rate
   - Set spending limits
   - Use multiple Gmail accounts

3. **Configure Rate Limiting:**
   - Max 3 OTP per user per hour
   - Queue emails during high traffic
   - Monitor bounce rate

---

## Support

- Gmail Help: https://support.google.com/mail
- Nodemailer Docs: https://nodemailer.com
- Backend Email Logs: `backend/email.log`

