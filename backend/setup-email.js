#!/usr/bin/env node
/* eslint-env node */

/**
 * Email OTP Setup Helper
 * Run: node setup-email.js
 * 
 * This script helps you configure email for OTP delivery
 */

const readline = require('readline')
const fs = require('fs')
const path = require('path')
const nodemailer = require('nodemailer')

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})

const envPath = path.join(__dirname, '.env')

function question(prompt) {
  return new Promise(resolve => {
    rl.question(prompt, resolve)
  })
}

async function testEmailConnection(email, password) {
  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: email,
        pass: password
      }
    })

    await transporter.verify()
    return true
  } catch (err) {
    console.error('❌ Connection failed:', err.message)
    return false
  }
}

async function setup() {
  console.log('\n' + '='.repeat(60))
  console.log('📧 Email OTP Configuration Setup')
  console.log('='.repeat(60))
  console.log('\nThis will set up email delivery for OTP codes.\n')

  const choice = await question('Choose email service:\n1) Gmail (recommended)\n2) Other SMTP service\n\nEnter choice (1 or 2): ')

  let emailUser, emailPass, emailService

  if (choice === '1') {
    emailService = 'gmail'
    console.log('\n📧 Gmail Setup:')
    console.log('1. Go to: https://myaccount.google.com/apppasswords')
    console.log('2. Select "Mail" and "Windows"')
    console.log('3. Copy the 16-character password')
    console.log('4. Paste it below\n')

    emailUser = await question('Gmail address: ')
    emailPass = await question('Gmail App Password (16 characters): ')

    // Test connection
    console.log('\n⏳ Testing connection...')
    const connected = await testEmailConnection(emailUser, emailPass)
    
    if (!connected) {
      console.log('❌ Connection failed. Please check your credentials.')
      rl.close()
      return
    }

    console.log('✅ Connection successful!')
  } else {
    emailService = await question('\nSMTP Service (e.g., outlook, yahoo, custom): ')
    emailUser = await question('Email address: ')
    emailPass = await question('Email password: ')
  }

  // Update .env file
  let envContent = fs.readFileSync(envPath, 'utf8')
  
  envContent = envContent.replace(
    /EMAIL_SERVICE=.*/,
    `EMAIL_SERVICE=${emailService}`
  )
  envContent = envContent.replace(
    /EMAIL_USER=.*/,
    `EMAIL_USER=${emailUser}`
  )
  envContent = envContent.replace(
    /EMAIL_PASS=.*/,
    `EMAIL_PASS=${emailPass}`
  )

  fs.writeFileSync(envPath, envContent, 'utf8')

  console.log('\n' + '='.repeat(60))
  console.log('✅ Email Configuration Saved!')
  console.log('='.repeat(60))
  console.log(`Service: ${emailService}`)
  console.log(`Email: ${emailUser}`)
  console.log('\n📝 Next steps:')
  console.log('1. Restart the backend: npm start')
  console.log('2. Users will receive real OTP emails!')
  console.log('='.repeat(60) + '\n')

  rl.close()
}

setup().catch(err => {
  console.error('Error:', err.message)
  rl.close()
  process.exit(1)
})
