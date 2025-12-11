# Digital Health Platform — MVP Design (Sierra Leone)

## Goal

Provide secure, localised mobile + web platform for clinics to digitise records, manage appointments, send SMS reminders, verify drugs via QR, and offer basic telemedicine — optimized for low-bandwidth Android phones.

## Primary Users

Clinicians, Clinic admins/pharmacists, Patients (Android), Ministry/NGOs (reporting)

## MVP Scope (Priority Order)

- User auth: phone + OTP, JWT for sessions
- Patient records: create/view/update (demographics, visits, meds)
- Appointments: book/confirm/cancel, basic calendar view
- SMS: OTP + reminders via a configurable provider (mock for MVP)
- QR: generate signed batch tokens + verification endpoint and QR data URL
- Offline: mobile caches patient summary, upcoming appointments, and recent batches; read-only offline + queued writes

Architecture (MVP)

- Monolith API (Node.js + Express) exposing REST endpoints + JSON
- Storage: file-based DB (lowdb) for MVP; migrate to Postgres for production
- Authentication: JWT access tokens; refresh tokens optional
- File storage: S3-compatible object storage for attachments (not included in MVP)
- Telemedicine: WebRTC for video (signaling excluded from MVP; integration notes below)

Offline & Low-bandwidth strategies

- Use compact JSON and gzip over HTTPS
- Server supports delta sync endpoints; client keeps a local cache (SQLite / Hive in Flutter)
- QR verification supports offline using signed token payloads cached in the app

Security & Compliance

- TLS everywhere (HTTPS) — required in deploy
- JWT secret and QR signing secret in environment variables
- Simple RBAC: roles (patient, clinician, pharmacist, admin)
- Audit logs stored immutably in logs collection (append-only)
- Data retention, backups, and legal review required before production rollout

Integrations

- SMS gateway: local telco HTTP API (replace `utils/sms.js` mock)
- Mobile money: optional for small payments (integrate after adoption)
- QR verification: signed JWT tokens (stateless verification)
- Telemedicine: recommended to use Jitsi or a simple SFU — signaling server and TURN/STUN required

Success metrics (MVP to measure)

- Adoption: X clinics onboarded in first 6 months
- Waiting time reduction: % decrease in average triage-to-consult time
- Telemedicine: number of consults via platform
- Drug verifications: # of QR scans and verified batches

Next steps

1. Replace lowdb with Postgres and add migrations
2. Implement refresh tokens + secure session management
3. Build Flutter Android app for patient (OTP, appointments, QR scan)
4. Build React admin panel (user management, clinic dashboards, reports)
5. Integrate real SMS provider and mobile money
