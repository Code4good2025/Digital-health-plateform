/* eslint-env node */

const nodemailer = require('nodemailer')
const fs = require('fs')
const path = require('path')

const LOG_FILE = path.join(__dirname, '../email.log')

// Create a transporter based on credentials
let transporter = null
let emailConfigured = false

if (process.env.EMAIL_USER && process.env.EMAIL_PASS && 
    process.env.EMAIL_USER !== 'your-email@gmail.com') {
  try {
    transporter = nodemailer.createTransport({
      service: process.env.EMAIL_SERVICE || 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    })
    emailConfigured = true
    console.log(`✅ Email service configured: ${process.env.EMAIL_SERVICE || 'gmail'}`)
    console.log(`   From: ${process.env.EMAIL_USER}`)
  } catch (err) {
    console.warn('⚠️  Email configuration error:', err.message)
  }
}

/**
 * Send OTP email to user
 * @param {string} email - User's email address
 * @param {string} message - Email message containing OTP code
 */
async function sendEmail(email, message) {
  const timestamp = new Date().toISOString()
  const logEntry = `[${timestamp}] TO: ${email}\nMESSAGE: ${message}\n`

  try {
    // Log to file for debugging
    fs.appendFileSync(LOG_FILE, logEntry, 'utf8')

    // Extract OTP code from message
    const otpCode = message.match(/\d{6}/)?.[0] || 'N/A'

    // ALWAYS display in console for user visibility
    console.log(`\n${'='.repeat(75)}`)
    console.log('📧 EMAIL OTP - VERIFY YOUR ACCOUNT')
    console.log('='.repeat(75))
    console.log(`📨 Recipient: ${email}`)
    console.log(`🔐 OTP CODE: ${otpCode}`)
    console.log(`📝 Full Message: ${message}`)
    console.log(`⏱️  Valid for: 5 minutes`)
    console.log('')
    console.log('👉 INSTRUCTIONS:')
    console.log('   1. Copy the OTP code above: ' + otpCode)
    console.log('   2. Go back to registration form')
    console.log('   3. Paste the code and click VERIFY')
    console.log('='.repeat(75) + '\n')

    // If not configured, show test mode and return
    if (!emailConfigured || !transporter) {
      console.log('📌 EMAIL MODE: Development/Console (Credentials not configured)')
      console.log('   To send real emails, run: node setup-email.js\n')
      
      fs.appendFileSync(LOG_FILE, `[DEV MODE] Displayed in console\n`, 'utf8')
      return { ok: true, message: 'OTP displayed in console' }
    }

    // Send email via SMTP (if configured)
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Digital Health Platform - OTP Verification Code',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f5f5f5;">
          <div style="background-color: white; border-radius: 8px; padding: 30px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
            <div style="text-align: center; margin-bottom: 20px;">
              <h2 style="color: #2a5298; margin: 0;">🏥 Digital Health Platform</h2>
            </div>
            <div style="border-top: 2px solid #2a5298; padding-top: 20px;">
              <p style="color: #333; font-size: 16px;">Hello,</p>
              <p style="color: #555; font-size: 14px; line-height: 1.6;">
                You have requested a verification code to access your Digital Health Platform account. 
                This code will expire in <strong>5 minutes</strong>.
              </p>

              <div style="background-color: #f0f4f8; border: 2px solid #2a5298; border-radius: 8px; padding: 20px; margin: 20px 0; text-align: center;">
                <p style="color: #666; margin: 0 0 10px 0; font-size: 12px;">Your verification code is:</p>
                <p style="color: #2a5298; font-size: 32px; font-weight: bold; margin: 0; letter-spacing: 2px; font-family: 'Courier New', monospace;">
                  ${otpCode}
                </p>
              </div>
              <p style="color: #555; font-size: 14px;">
                <strong>Important:</strong> Never share this code with anyone. Our staff will never ask for your verification code.
              </p>
              <p style="color: #888; font-size: 12px; margin-top: 20px; border-top: 1px solid #ddd; padding-top: 20px;">
                This is an automated message. Please do not reply to this email.
              </p>
            </div>
            <div style="text-align: center; margin-top: 20px; color: #999; font-size: 11px;">
              <p>Digital Health Platform - Sierra Leone © 2025</p>
            </div>
          </div>
        </div>
      `,
      text: message
    }

    const result = await transporter.sendMail(mailOptions)
    
    console.log(`\n${'='.repeat(70)}`)
    console.log('✅ EMAIL SENT SUCCESSFULLY')
    console.log('='.repeat(70))
    console.log(`📨 To: ${email}`)
    console.log(`🔐 OTP Code: ${otpCode}`)
    console.log(`📝 Subject: Digital Health Platform - OTP Verification Code`)
    console.log(`📌 Message ID: ${result.messageId}`)
    console.log('='.repeat(70) + '\n')
    
    fs.appendFileSync(LOG_FILE, `[SUCCESS] Message ID: ${result.messageId}\n`, 'utf8')
    return { ok: true, messageId: result.messageId, message: 'Email sent successfully' }
  } catch (err) {
    console.error(`\n❌ Failed to send email to ${email}:`, err.message)
    fs.appendFileSync(LOG_FILE, `[ERROR] ${err.message}\n`, 'utf8')
    // Log the error but don't fail the OTP request
    const errorEntry = `[ERROR at ${new Date().toISOString()}] Email to ${email} failed: ${err.message}\n`
    fs.appendFileSync(LOG_FILE, errorEntry, 'utf8')
    return { ok: false, error: err.message }
  }
}

module.exports = { sendEmail }
