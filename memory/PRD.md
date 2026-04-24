# MediVault — Product Requirements Document

## Original Problem Statement
Create a complete frontend-only Hospital/Clinic Appointment Management System using React.js with Tailwind CSS, React Router, Recharts, Context API, responsive mobile-first design, clean modern healthcare UI theme.

## Architecture
- **Stack**: React 19 + React Router v7 + Tailwind + Shadcn UI + Recharts
- **State**: Context API (Auth, Theme, Notifications)
- **Data**: Mock service layer (`src/services/mockData.js`) — simulated async API with in-memory store
- **Auth**: localStorage-based with 4 pre-seeded demo accounts
- **Theme**: Premium Clinical (deep emerald + navy) with full dark-mode support
- **Fonts**: Outfit (display/headings) + Manrope (body) + JetBrains Mono (numerics)

## User Personas
1. **Admin** — oversees clinic analytics, manages staff and patients
2. **Doctor** — views appointments, writes prescriptions, manages availability
3. **Receptionist** — registers patients, books appointments, manages live queue
4. **Patient** — books/cancels/reschedules visits, views prescriptions, manages profile

## Demo Credentials
| Role | Email | Password |
|------|-------|----------|
| Admin | admin@medivault.com | admin123 |
| Doctor | doctor@medivault.com | doctor123 |
| Receptionist | reception@medivault.com | reception123 |
| Patient | patient@medivault.com | patient123 |

## What's Been Implemented (Feb 2026)

### Core System
- Role-based protected routing (ProtectedRoute + RoleGuard)
- Dashboard layout with collapsible sidebar (mobile), topbar with search, notification bell, avatar
- Dark/light theme toggle with localStorage persistence
- Role-keyed notification center (seed per role) + dropdown + toast alerts (sonner) + full notifications page

### Admin Panel (/admin)
- Overview with 4 KPI cards, 5 Recharts visualizations (daily patients area, revenue bars, appointment trends line, doctor performance bars, status pie)
- Manage Doctors / Patients / Receptionists (CRUD via dialogs, search, pagination, availability switches)

### Doctor Panel (/doctor)
- Dashboard: today's appointments, per-day bar chart, weekly visits line chart
- All appointments table with status actions (complete)
- Add Prescription form (multi-medicine with dosage/frequency/duration)
- Prescription history with modal preview
- Weekly availability + time-slot scheduler

### Receptionist Panel (/receptionist)
- Live queue token progress + hourly timeline + appointment calendar
- Patient registration form
- 3-step appointment booking workflow (patient+doctor → date+time → confirm → success)
- Queue management with "Advance queue" control
- Doctor availability cards

### Patient Panel (/patient)
- Dashboard: upcoming appointments, recent prescriptions, KPI cards
- 4-step appointment booking flow (search doctor → date+time → review → confirmed with token)
- Appointment history with cancel + reschedule flows
- Prescription list with preview modal + download button
- Profile page with full editing

### UI/UX
- Premium clinical aesthetic: deep emerald primary, navy secondary, amber accent
- Outfit (display) + Manrope (body) fonts
- Data-testid coverage on all interactive elements
- Responsive: desktop + tablet + mobile (375px+)
- Micro-animations, skeleton loaders, empty states
- Glassmorphism hero on login page

## Next Action Items (backlog)

### P1 (next iteration)
- Real backend (FastAPI + MongoDB) to replace mock layer
- Real authentication (JWT + bcrypt)
- Email/SMS integration for actual reminders (Resend + Twilio)
- PDF prescription generation and download
- File uploads for medical reports (object storage)

### P2
- Payment integration (Stripe) for consultation fees
- Telemedicine video consultation
- Lab results upload + viewer
- Multi-clinic support
- Audit log for admin
