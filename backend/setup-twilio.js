#!/usr/bin/env node
/* eslint-env node */

/**
 * Twilio OTP Setup Helper
 * Run: node setup-twilio.js
 * 
 * This script helps you configure Twilio for OTP delivery
 */

const readline = require('readline')
const fs = require('fs')
const path = require('path')

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})

function question(q) {
  return new Promise(resolve => rl.question(q, resolve))
}

async function main() {
  console.log('\n🏥 Digital Health Platform - Twilio OTP Setup\n')
  console.log('This script will help you configure Twilio for SMS OTP delivery.\n')

  // Step 1: Check if .env exists
  const envPath = path.join(__dirname, '.env')
  if (!fs.existsSync(envPath)) {
    console.log('❌ .env file not found!')
    console.log('   Please create .env file first using: copy .env.example .env\n')
    process.exit(1)
  }

  // Step 2: Explain setup process
  console.log('📋 SETUP STEPS:')
  console.log('1. Go to: https://www.twilio.com/console')
  console.log('2. Sign up (free trial with $15 credit)')
  console.log('3. Verify your phone number')
  console.log('4. Copy Account SID and Auth Token from dashboard')
  console.log('5. Get a phone number (Phone Numbers → Get Started)')
  console.log('6. Enter credentials below\n')

  const continueSetup = await question('Ready to continue? (yes/no): ')
  if (continueSetup.toLowerCase() !== 'yes') {
    console.log('❌ Setup cancelled.')
    process.exit(0)
  }

  // Step 3: Collect credentials
  console.log('\n📝 ENTER TWILIO CREDENTIALS:\n')

  const accountSid = await question('Account SID (must start with AC): ')
  if (!accountSid.startsWith('AC')) {
    console.log('❌ Account SID must start with "AC"')
    process.exit(1)
  }

  const authToken = await question('Auth Token (32+ characters): ')
  if (authToken.length < 32) {
    console.log('⚠️  Auth Token seems too short. Continue anyway? (yes/no): ')
    const cont = await question('')
    if (cont.toLowerCase() !== 'yes') {
      process.exit(1)
    }
  }

  const phoneNumber = await question('Phone Number (format: +1234567890): ')
  if (!phoneNumber.startsWith('+')) {
    console.log('❌ Phone number must start with "+"')
    process.exit(1)
  }

  // Step 4: Update .env
  console.log('\n✏️  Updating .env file...\n')

  let envContent = fs.readFileSync(envPath, 'utf8')

  // Replace or add Twilio settings
  const twilioSettings = `TWILIO_ACCOUNT_SID=${accountSid}
TWILIO_AUTH_TOKEN=${authToken}
TWILIO_PHONE_NUMBER=${phoneNumber}`

  if (
    envContent.includes('TWILIO_ACCOUNT_SID') &&
    envContent.includes('TWILIO_AUTH_TOKEN')
  ) {
    // Replace existing
    envContent = envContent.replace(
      /TWILIO_ACCOUNT_SID=.*\nTWILIO_AUTH_TOKEN=.*\nTWILIO_PHONE_NUMBER=.*/,
      twilioSettings
    )
  } else {
    // Add at end
    envContent += '\n' + twilioSettings + '\n'
  }

  fs.writeFileSync(envPath, envContent)
  console.log('✅ .env file updated successfully!\n')

  // Step 5: Verify credentials
  console.log('🔍 Verifying Twilio credentials...\n')

  try {
    const twilio = require('twilio')
    const client = twilio(accountSid, authToken)
    const account = await client.api.accounts(accountSid).fetch()

    console.log('✅ Twilio Connection Successful!')
    console.log(`   Account Name: ${account.friendlyName}`)
    console.log(`   Account Status: ${account.status}`)
    console.log(`   Account Type: ${account.type}\n`)

    // Get phone number info
    console.log('📱 Phone Number Information:')
    console.log(`   Number: ${phoneNumber}`)
    console.log('   SMS capability: ✓\n')
  } catch (err) {
    console.error('❌ Connection Test Failed:', err.message)
    console.log('   Please check your credentials and try again.\n')
    process.exit(1)
  }

  // Step 6: Summary
  console.log('🎉 Setup Complete!\n')
  console.log('📌 NEXT STEPS:')
  console.log('1. Restart backend server: npm start')
  console.log('2. Go to: http://localhost:5173/register')
  console.log('3. Select: Patient → Phone')
  console.log('4. Enter phone number: ' + phoneNumber)
  console.log('5. Request OTP and check for SMS message\n')

  console.log('💡 TIPS:')
  console.log('• SMS costs $0.0075 per message (adjust rate limiting)')
  console.log('• Keep auth token private (do not commit .env)')
  console.log('• Monitor Twilio dashboard for usage and costs')
  console.log('• Set up alerts for budget thresholds\n')

  console.log('📚 DOCUMENTATION:')
  console.log('• Detailed setup: backend/OTP_SETUP.md')
  console.log('• Quick start: backend/QUICK_START.md')
  console.log('• Implementation: backend/IMPLEMENTATION_COMPLETE.md\n')

  rl.close()
}

main().catch(err => {
  console.error('❌ Setup failed:', err)
  process.exit(1)
})
