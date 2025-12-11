#!/usr/bin/env node
/* Quick API test script */

const http = require('http')

function makeRequest(method, path, body) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 4000,
      path,
      method,
      headers: {
        'Content-Type': 'application/json'
      }
    }

    const req = http.request(options, (res) => {
      let data = ''
      res.on('data', (chunk) => { data += chunk })
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, body: JSON.parse(data) })
        } catch {
          resolve({ status: res.statusCode, body: data })
        }
      })
    })

    req.on('error', reject)
    if (body) req.write(JSON.stringify(body))
    req.end()
  })
}

async function runTests() {
  try {
    console.log('\n=== OTP Optional Registration Tests ===\n')

    // Test 1: Check config
    console.log('Test 1: GET /auth/config')
    const cfg = await makeRequest('GET', '/auth/config', null)
    console.log(`Status: ${cfg.status}`)
    console.log(`OTP Optional: ${cfg.body.otpOptional}`)
    console.log(`Response: ${JSON.stringify(cfg.body, null, 2)}\n`)

    // Test 2: Register patient
    console.log('Test 2: POST /auth/register (patient)')
    const patient = await makeRequest('POST', '/auth/register', {
      name: 'Alice Patient',
      email: 'alice@test.com',
      userType: 'patient',
      contactMethod: 'email'
    })
    console.log(`Status: ${patient.status}`)
    console.log(`OK: ${patient.body.ok}`)
    console.log(`Message: ${patient.body.message}`)
    console.log(`Token (first 30 chars): ${patient.body.token ? patient.body.token.substring(0, 30) + '...' : 'NONE'}`)
    console.log(`User: ${JSON.stringify(patient.body.user, null, 2)}\n`)

    // Test 3: Register clinic
    console.log('Test 3: POST /auth/register (clinic)')
    const clinic = await makeRequest('POST', '/auth/register', {
      name: 'Hope Clinic',
      phone: '+232786123456',
      clinicName: 'Hope Hospital',
      clinicLocation: 'Freetown',
      userType: 'clinic',
      contactMethod: 'phone'
    })
    console.log(`Status: ${clinic.status}`)
    console.log(`OK: ${clinic.body.ok}`)
    console.log(`Message: ${clinic.body.message}`)
    console.log(`Token (first 30 chars): ${clinic.body.token ? clinic.body.token.substring(0, 30) + '...' : 'NONE'}`)
    console.log(`User: ${JSON.stringify(clinic.body.user, null, 2)}\n`)

    // Test 4: Login without OTP
    console.log('Test 4: POST /auth/login-or-register (phone)')
    const login = await makeRequest('POST', '/auth/login-or-register', {
      phone: '+232786654321',
      name: 'Bob User'
    })
    console.log(`Status: ${login.status}`)
    console.log(`OK: ${login.body.ok}`)
    console.log(`Message: ${login.body.message}`)
    console.log(`Token (first 30 chars): ${login.body.token ? login.body.token.substring(0, 30) + '...' : 'NONE'}`)
    console.log(`User: ${JSON.stringify(login.body.user, null, 2)}\n`)

    console.log('✅ All tests completed successfully!')
  } catch (err) {
    console.error('❌ Test error:', err.message)
    process.exit(1)
  }
}

runTests()
