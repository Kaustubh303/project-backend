# MediVault — Node.js + Express + MySQL Backend

Production-ready backend for the MediVault Hospital/Clinic Appointment Management System. Pairs with the existing React frontend.

## Tech Stack

- **Node.js 18+** + **Express 4**
- **MySQL 8** via **Sequelize 6** (mysql2 driver)
- **JWT** auth with **bcryptjs** password hashing
- CORS, morgan logging, express-validator, dotenv

## Quick Start

### 1. Prerequisites

- Node.js ≥ 18
- MySQL 8 running locally (or a hosted MySQL — PlanetScale, AWS RDS, Railway, etc.)

### 2. Install

```bash
cd backend-node
npm install        # or: yarn install
cp .env.example .env
# edit .env and set DB credentials + JWT_SECRET
```

### 3. Create the database

```bash
mysql -u root -p -e "CREATE DATABASE medivault CHARACTER SET utf8mb4;"
```

(Optional) If you prefer raw SQL, you can also run `mysql -u root -p medivault < sql/schema.sql`. Sequelize will keep the schema in sync automatically on first start.

### 4. Seed demo data

```bash
npm run seed              # add seed data, keeps existing rows
npm run db:reset          # DROP all tables, recreate, seed fresh
```

### 5. Run

```bash
npm run dev      # nodemon, hot reload
npm start        # plain node
```

The API listens on `http://localhost:8001` by default.

## Demo Accounts (after seed)

| Role         | Email                     | Password       |
|--------------|---------------------------|----------------|
| Admin        | admin@medivault.com       | admin123       |
| Doctor       | doctor@medivault.com      | doctor123      |
| Receptionist | reception@medivault.com   | reception123   |
| Patient      | patient@medivault.com     | patient123     |

## API Reference (all routes prefixed with `/api`)

### Auth
- `POST /api/auth/register` — `{ name, email, password, phone? }` → `{ token, user }`
- `POST /api/auth/login` — `{ email, password }` → `{ token, user }`
- `GET  /api/auth/me` — returns the authenticated user

### Doctors
- `GET    /api/doctors` *(any auth)*
- `POST   /api/doctors` *(admin)* — `{ name, email, password?, specialty, phone?, fee?, experience? }`
- `PUT    /api/doctors/:id` *(admin/doctor)*
- `DELETE /api/doctors/:id` *(admin)*

### Patients
- `GET    /api/patients` *(any auth)*
- `POST   /api/patients` *(admin/receptionist)*
- `PUT    /api/patients/:id` *(any auth)*
- `DELETE /api/patients/:id` *(admin)*

### Receptionists
- `GET/POST/PUT/DELETE /api/receptionists` *(admin)*

### Appointments
- `GET    /api/appointments?patient_id=&doctor_id=&date=&status=`
- `POST   /api/appointments` — `{ patient_id, doctor_id, date, time, reason }`
- `PUT    /api/appointments/:id` — partial update (e.g. reschedule, status change)
- `DELETE /api/appointments/:id` — sets status to `cancelled`

### Prescriptions
- `GET  /api/prescriptions?patient_id=&doctor_id=`
- `POST /api/prescriptions` *(doctor/admin)* — `{ patient_id, doctor_id, diagnosis, notes?, medicines: [{name,dosage,frequency,duration}] }`
- `GET  /api/prescriptions/:id`

### Queue
- `GET  /api/queue?date=YYYY-MM-DD`
- `POST /api/queue` *(receptionist/admin)* — `{ token, patient_id, doctor_id, patient_name, doctor_name, date }`
- `POST /api/queue/advance` *(receptionist/admin)*

### Notifications
- `GET  /api/notifications` (current user only)
- `POST /api/notifications` — `{ user_id?, title, body, type?, channel? }`
- `PUT  /api/notifications/:id/read`
- `POST /api/notifications/read-all`
- `DELETE /api/notifications/:id`

### Analytics
- `GET /api/analytics` *(admin/doctor)* — KPIs + chart data for dashboards

All write/protected routes require `Authorization: Bearer <token>`.

## Project Structure

```
backend-node/
├── server.js                # express app entrypoint
├── package.json
├── .env.example
├── config/
│   └── database.js          # Sequelize connection
├── models/
│   ├── index.js             # model registry + associations
│   ├── User.js
│   ├── Appointment.js
│   ├── Prescription.js
│   ├── Medicine.js
│   ├── QueueToken.js
│   └── Notification.js
├── controllers/             # route handlers
├── routes/                  # express routers (one per resource)
├── middleware/
│   ├── auth.js              # JWT verification + role guards
│   └── errorHandler.js
├── seeders/
│   └── seed.js              # demo data + accounts
├── sql/
│   └── schema.sql           # raw MySQL DDL (alternative to ORM sync)
└── utils/
    └── helpers.js
```

## Connecting the React Frontend

See `INTEGRATION.md` for step-by-step instructions on swapping the mock data layer for live API calls.

In short:

1. Set `REACT_APP_BACKEND_URL=http://localhost:8001` in `frontend/.env`.
2. Replace `frontend/src/services/mockData.js` with `frontend/src/services/api.js` (provided in `INTEGRATION.md`).
3. Update `AuthContext` to call `/api/auth/login` and `/api/auth/register`.

## Deployment Tips

- **Hosted MySQL**: PlanetScale, AWS RDS, Google Cloud SQL, Railway, Render, etc.
- **App hosting**: Render, Railway, Fly.io, AWS ECS/Elastic Beanstalk, Vercel (serverless requires a different shape — see Express+Vercel guides).
- Always set a long random `JWT_SECRET` in production.
- Set `NODE_ENV=production` to disable schema auto-sync; use migrations instead.
- Restrict `CORS_ORIGIN` to your real frontend domain.

## License

MIT
