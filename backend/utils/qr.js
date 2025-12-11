const jwt = require('jsonwebtoken')
const QRCode = require('qrcode')

const QR_SECRET = process.env.QR_SECRET || 'change-me-qr-secret'

function generateBatchToken(batchId, meta = {}) {
  const payload = { batchId, meta }
  return jwt.sign(payload, QR_SECRET, { expiresIn: '30d' })
}

async function generateQrDataUrl(token) {
  return QRCode.toDataURL(token)
}

function verifyBatchToken(token) {
  try {
    return jwt.verify(token, QR_SECRET)
  } catch {
    return null
  }
}

module.exports = { generateBatchToken, generateQrDataUrl, verifyBatchToken }
