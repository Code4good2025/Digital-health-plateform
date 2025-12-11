/* eslint-env node */

const fs = require('fs')
const path = require('path')

const LOG_FILE = path.join(__dirname, '..', 'sms.log')

// Initialize Twilio client only if credentials are provided
let client = null
let isConfigured = false
let hasLoggedTwilioStatus = false

// Check if Twilio credentials are actually configured (not placeholders)
const hasTwilioCredentials = process.env.TWILIO_ACCOUNT_SID &&
  process.env.TWILIO_AUTH_TOKEN &&
  process.env.TWILIO_ACCOUNT_SID !== 'your-account-sid' &&
  process.env.TWILIO_ACCOUNT_SID.startsWith('AC')

if (hasTwilioCredentials) {
  try {
    const twilio = require('twilio')

    // Validate credentials format
    if (!process.env.TWILIO_ACCOUNT_SID.startsWith('AC')) {
      throw new Error('TWILIO_ACCOUNT_SID must start with "AC"')
    }
    if (process.env.TWILIO_AUTH_TOKEN.length < 32) {
      throw new Error('TWILIO_AUTH_TOKEN seems incomplete (< 32 chars)')
    }
    if (!process.env.TWILIO_PHONE_NUMBER?.startsWith('+')) {
      throw new Error('TWILIO_PHONE_NUMBER must start with "+"')
    }

    client = twilio(
      process.env.TWILIO_ACCOUNT_SID,
      process.env.TWILIO_AUTH_TOKEN
    )
    isConfigured = true
    console.log('✅ Twilio initialized successfully')
    console.log(`   From: ${process.env.TWILIO_PHONE_NUMBER}`)
    hasLoggedTwilioStatus = true
  } catch {
    if (!hasLoggedTwilioStatus) {
      console.log('ℹ️  Twilio not configured (using development/fallback mode)')
      hasLoggedTwilioStatus = true
    }
    isConfigured = false
  }
} else {
  if (!hasLoggedTwilioStatus) {
    console.log('ℹ️  Twilio not configured (using development/fallback mode)')
    hasLoggedTwilioStatus = true
  }
}

/**
 * Validate phone number format (E.164)
 * @param {string} phone - Phone number to validate
 * @returns {boolean} - True if valid
 */
function isValidPhoneNumber(phone) {
  // E.164 format: +1 to 15 digits
  return /^\+[1-9]\d{1,14}$/.test(phone)
}

/**
 * Retry strategy for Twilio API calls
 * @param {Function} fn - Async function to retry
 * @param {number} maxRetries - Max retry attempts
 * @param {number} delayMs - Initial delay in milliseconds
 * @returns {Promise} - Result of function
 */
async function retryWithBackoff(fn, maxRetries = 3, delayMs = 1000) {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fn()
    } catch (err) {
      if (attempt === maxRetries) throw err

      const delay = delayMs * Math.pow(2, attempt - 1) // Exponential backoff
      console.log(`⏳ Retry attempt ${attempt}/${maxRetries} after ${delay}ms...`)
      await new Promise(resolve => setTimeout(resolve, delay))
    }
  }
}

/**
 * Send OTP SMS to user via Twilio
 * @param {string} phone - User's phone number (E.164 format: +2327XXXXXXX)
 * @param {string} message - SMS message containing OTP code
 * @returns {Promise<{ok: boolean, sid?: string, message?: string, error?: string}>}
 */
async function sendSMS(phone, message) {
  const timestamp = new Date().toISOString()
  const logEntry = `[${timestamp}] SMS to ${phone}\nMESSAGE: ${message}\n`

  try {
    // Log to file for debugging
    fs.appendFileSync(LOG_FILE, logEntry, 'utf8')

    // Validate phone number
    if (!isValidPhoneNumber(phone)) {
      const error = `Invalid phone format: ${phone}. Expected E.164: +232XXXXXXXXX`
      console.error(`❌ ${error}`)
      fs.appendFileSync(LOG_FILE, `[ERROR] ${error}\n`, 'utf8')
      return { ok: false, error }
    }

    // Check if Twilio is configured
    if (!isConfigured || !client) {
      console.log(`\n${'='.repeat(75)}`)
      console.log('📱 SMS OTP - VERIFY YOUR ACCOUNT')
      console.log('='.repeat(75))
      console.log(`📞 Recipient: ${phone}`)
      console.log(`🔐 OTP CODE: ${message.match(/\d{6}/)?.[0] || 'N/A'}`)
      console.log(`📝 Full Message: ${message}`)
      console.log(`⏱️  Valid for: 5 minutes`)
      console.log('')
      console.log('👉 INSTRUCTIONS:')
      console.log('   1. Copy the OTP code above')
      console.log('   2. Go back to registration form')
      console.log('   3. Paste the code and click VERIFY')
      console.log('='.repeat(75))
      console.log('📌 SMS MODE: Development/Console (Twilio not configured)')
      console.log('   To send real SMS, run: node setup-twilio.js\n')
      fs.appendFileSync(LOG_FILE, `[TEST MODE] Displayed in console\n`, 'utf8')
      return { ok: true, message: 'SMS logged (development mode)' }
    }

    // Send SMS via Twilio with retry strategy
    const result = await retryWithBackoff(
      () =>
        client.messages.create({
          body: message,
          from: process.env.TWILIO_PHONE_NUMBER,
          to: phone
        }),
      3, // max retries
      1000 // initial delay
    )

    console.log(
      `✅ SMS sent to ${phone} (SID: ${result.sid}, Status: ${result.status})`
    )
    fs.appendFileSync(
      LOG_FILE,
      `[SUCCESS] SID: ${result.sid}, Status: ${result.status}\n`,
      'utf8'
    )

    return {
      ok: true,
      sid: result.sid,
      status: result.status,
      message: 'SMS sent successfully'
    }
  } catch (err) {
    console.error(`❌ Failed to send SMS to ${phone}:`, err.message)

    // Log the specific error
    const errorMessage = err.message || 'Unknown error'
    const errorEntry = `[ERROR at ${timestamp}] ${errorMessage}\n`
    fs.appendFileSync(LOG_FILE, errorEntry, 'utf8')

    // Determine if error is retryable
    const isRetryable =
      err.message?.includes('ECONNREFUSED') ||
      err.message?.includes('ETIMEDOUT') ||
      err.message?.includes('503') ||
      err.message?.includes('429')

    return {
      ok: false,
      error: errorMessage,
      retryable: isRetryable,
      message: isRetryable
        ? 'SMS delivery temporarily unavailable. Please try again.'
        : 'SMS delivery failed. Please check phone number format.'
    }
  }
}

/**
 * Send bulk OTP SMS
 * @param {Array<string>} phones - Array of phone numbers
 * @param {string} message - SMS message
 * @returns {Promise<Array>} - Results for each phone
 */
async function sendBulkSMS(phones, message) {
  console.log(`📤 Sending OTP SMS to ${phones.length} recipients...`)
  const results = await Promise.allSettled(
    phones.map(phone => sendSMS(phone, message))
  )

  const stats = {
    total: phones.length,
    success: 0,
    failed: 0,
    retryable: 0,
    results: []
  }

  results.forEach((result) => {
    if (result.status === 'fulfilled') {
      stats.results.push(result.value)
      if (result.value.ok) {
        stats.success++
      } else {
        stats.failed++
        if (result.value.retryable) stats.retryable++
      }
    } else {
      stats.failed++
      stats.results.push({ ok: false, error: result.reason.message })
    }
  })

  console.log(
    `📊 SMS Results: ${stats.success} sent, ${stats.failed} failed, ${stats.retryable} retryable`
  )
  return stats
}

module.exports = { sendSMS, sendBulkSMS, isValidPhoneNumber }
