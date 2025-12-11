/* eslint-env node */

/**
 * Twilio OTP Configuration Guide
 * 
 * This file helps you properly set up Twilio for OTP delivery
 */

const twilio = require('twilio')

/**
 * Step 1: Get Twilio Credentials
 * 
 * 1. Go to: https://www.twilio.com/console
 * 2. Sign up (free trial with $15 credit)
 * 3. Verify your phone number
 * 4. Create a project called "Digital Health Platform"
 * 5. Copy these from your dashboard:
 *    - Account SID (starts with AC)
 *    - Auth Token (32+ character string)
 * 
 * 6. Get a phone number:
 *    - Dashboard → Phone Numbers → Get Started
 *    - Select: SMS capability
 *    - Region: Select your country (Sierra Leone, etc.)
 *    - Buy number (or use trial number)
 *    - Copy the number (+1234567890 format)
 */

// Step 2: Add to .env file
const ENV_TEMPLATE = `
# SMS Configuration (Twilio) - Copy from console.twilio.com
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_PHONE_NUMBER=+1234567890
`

/**
 * Step 3: Validate Twilio Credentials
 * 
 * This function checks if credentials are properly configured
 */
function validateTwilioConfig() {
  const { TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_PHONE_NUMBER } = process.env

  const errors = []

  if (!TWILIO_ACCOUNT_SID) {
    errors.push('❌ TWILIO_ACCOUNT_SID not configured in .env')
  } else if (!TWILIO_ACCOUNT_SID.startsWith('AC')) {
    errors.push('❌ TWILIO_ACCOUNT_SID must start with "AC" (check if copied correctly)')
  }

  if (!TWILIO_AUTH_TOKEN) {
    errors.push('❌ TWILIO_AUTH_TOKEN not configured in .env')
  } else if (TWILIO_AUTH_TOKEN.length < 32) {
    errors.push('❌ TWILIO_AUTH_TOKEN seems too short (should be 32+ characters)')
  }

  if (!TWILIO_PHONE_NUMBER) {
    errors.push('❌ TWILIO_PHONE_NUMBER not configured in .env')
  } else if (!TWILIO_PHONE_NUMBER.startsWith('+')) {
    errors.push('❌ TWILIO_PHONE_NUMBER must start with "+" (E.164 format)')
  } else if (TWILIO_PHONE_NUMBER.length < 10) {
    errors.push('❌ TWILIO_PHONE_NUMBER seems too short (should be +1 to +15 digits)')
  }

  if (errors.length > 0) {
    console.log('\n⚠️  TWILIO CONFIGURATION ISSUES:\n')
    errors.forEach(err => console.log(err))
    console.log('\n📝 Add to .env file:\n' + ENV_TEMPLATE)
    return false
  }

  console.log('✅ Twilio credentials configured correctly')
  console.log(`   Account SID: ${TWILIO_ACCOUNT_SID.substring(0, 6)}...`)
  console.log(`   From Number: ${TWILIO_PHONE_NUMBER}`)
  return true
}

/**
 * Step 4: Test Twilio Connection
 * 
 * This function tests if Twilio credentials work
 */
async function testTwilioConnection() {
  try {
    const { TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN } = process.env

    if (!TWILIO_ACCOUNT_SID || !TWILIO_AUTH_TOKEN) {
      console.log('⏭️  Skipping Twilio connection test (credentials not configured)')
      return false
    }

    const client = twilio(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN)
    const account = await client.api.accounts(TWILIO_ACCOUNT_SID).fetch()

    console.log('✅ Twilio Connection Test Passed')
    console.log(`   Account Name: ${account.friendlyName}`)
    console.log(`   Account Status: ${account.status}`)
    console.log(`   Account Type: ${account.type}`)

    return true
  } catch (err) {
    console.error('❌ Twilio Connection Test Failed:', err.message)
    console.error('   Check your Account SID and Auth Token')
    return false
  }
}

/**
 * Step 5: OTP Best Practices
 */
const OTP_BEST_PRACTICES = `
🔒 OTP BEST PRACTICES:

1. CODE GENERATION:
   ✓ 6-digit numeric codes (100000-999999)
   ✓ Cryptographically random (use crypto.randomInt())
   ✓ Never reuse codes
   ✓ One code per user per session

2. MESSAGE CONTENT:
   ✓ Include code: "Your code is 123456"
   ✓ Include TTL: "Expires in 5 minutes"
   ✓ Brand name: "Digital Health Platform"
   ✓ Security warning: "Never share this code"
   ✓ Keep under 160 characters for SMS

3. EXPIRATION:
   ✓ 5-10 minutes typically (we use 5 min)
   ✓ Server-side validation of TTL
   ✓ Frontend countdown timer
   ✓ Clear error if expired

4. RATE LIMITING:
   ✓ Max 3 OTP requests per user per hour
   ✓ Track failed attempts per IP
   ✓ Lock account after 5 failed attempts
   ✓ Require CAPTCHA after 3 failures

5. SECURITY:
   ✓ HTTPS only (no HTTP)
   ✓ Never log full codes
   ✓ Hash codes in database
   ✓ Use secure random generator
   ✓ Rotate Twilio credentials regularly

6. MONITORING:
   ✓ Log all OTP sends (to sms.log)
   ✓ Log all verification attempts
   ✓ Alert on unusual patterns
   ✓ Track success/failure rates
   ✓ Monitor Twilio costs

7. ERROR HANDLING:
   ✓ Invalid OTP: Clear error message
   ✓ Expired OTP: Tell user to request new
   ✓ Rate limited: Tell user to wait
   ✓ Send failed: Retry after 5 seconds
   ✓ Network error: Graceful fallback
`

/**
 * Step 6: Troubleshooting
 */
const TROUBLESHOOTING = `
🔧 TROUBLESHOOTING TWILIO OTP:

ISSUE: "accountSid must start with AC"
→ Check Account SID is copied correctly
→ Must start with "AC"
→ Remove any spaces

ISSUE: "Authentication failed"
→ Auth Token is incorrect or incomplete
→ Copy full token (32+ characters)
→ No extra spaces or newlines

ISSUE: "SMS not received"
→ Phone number format must be E.164: +1234567890
→ Include country code (Sierra Leone: +232)
→ Check Twilio account has SMS credits
→ Verify number isn't blocked

ISSUE: "No pool members available"
→ Twilio API temporarily unavailable
→ Implement exponential backoff retry
→ Fall back to email if SMS fails

ISSUE: "Invalid phone number"
→ Must include country code: +232
→ No spaces or dashes: +2327XXXXXXX
→ Check number format on frontend

ISSUE: "Account suspended"
→ Check Twilio dashboard for alerts
→ May be due to abuse or payment
→ Contact Twilio support

ISSUE: High costs
→ Monitor SMS usage in Twilio dashboard
→ Set up alerts for high volume
→ Implement stricter rate limiting
`

module.exports = {
  validateTwilioConfig,
  testTwilioConnection,
  OTP_BEST_PRACTICES,
  TROUBLESHOOTING,
  ENV_TEMPLATE
}
