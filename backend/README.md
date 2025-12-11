# Digital Health Platform — Backend MVP

## Quick start (Windows PowerShell)

 ```powershell
 cd backend
 npm install
 # copy .env.example to .env and set secrets
 npm run dev   # requires nodemon
 # or
 npm start
 ```

## API highlights (MVP)

- POST /auth/request-otp { phone }
- POST /auth/verify-otp { phone, code }
- GET /patients?q=.. (protected)
- POST /patients (protected)
- POST /appointments (protected)
- POST /admin/batches { batchId, meta } (protected; admin)
- POST /verify-qr { token }

## Notes

- This is a minimal scaffold. Replace `utils/sms.js` with a real telco SMS gateway for OTPs and reminders.
- lowdb file `backend-db.json` stores data in project root for quick testing — migrate to Postgres for production.
- Ensure `JWT_SECRET` and `QR_SECRET` are strong and stored securely.
