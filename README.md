# MediCare+ — React Healthcare Portal UI

A full patient/admin healthcare portal built with React, React Router, and Recharts.

## Pages

**Auth**
- Sign up (`/signup`) — name, contact number, email, password, terms checkbox
- Log in (`/login`) — email, password, remember me

**Patient** (light sidebar shell — Dashboard, Appointments, Medical Records, Payments, Messages, Settings)
- Patient Dashboard (`/dashboard`) — hero banner, stat cards, recent records, health summary, recent appointments, recent prescriptions
- Book Appointment (`/appointments`) — doctor/department/date/time picker, reason, file upload, confirmation
- Medical Record Details (`/records`) — patient info, tabs, medical history timeline, current medicine, lab reports
- Online Payment (`/payments`) — invoice summary, payment method selector, card form, payment history

**Admin** (light sidebar shell — Dashboard, Patients, Doctors, Lab Reports, Users, Appointments, Payments, Messages, Settings)
- Admin Dashboard (`/admin`) — hero banner, stat cards, Appointments/Revenue charts, recent appointments & registrations

## Authentication & role-based routing

There's no backend, so "role" is simulated in `src/context/AuthContext.jsx`: any email
containing `admin` (e.g. `admin@medicare.com`) becomes an **admin** account, everything
else is a **patient** account.

- Logging in or signing up auto-forwards: admin → `/admin`, patient → `/dashboard`.
- `Protected` (in `src/App.jsx`) guards every route — signed-out users are sent to
  `/login`, and a patient hitting an admin-only route (or vice versa) is bounced to
  their own dashboard instead of an error page.
- Shared pages (Appointments, Medical Records, Payments, Messages, Settings) render
  inside whichever sidebar matches the logged-in user's role, via `AppShell`
  (`src/components/AppShell.jsx`), so an admin browsing Payments still sees the admin
  navigation, and a patient sees the patient navigation.

Swap the logic in `AuthContext` for a real API call when you wire up a backend — the
routing/guarding in `App.jsx` doesn't need to change.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Push to GitHub

```bash
git remote add origin https://github.com/<your-username>/medicare-ui.git
git branch -M main
git push -u origin main
```

## Structure

```
src/
  components/
    Logo.jsx            Brand mark
    AuthLayout.jsx       Split-card layout for Sign up / Log in
    PatientShell.jsx     Light sidebar + topbar shell (patient nav)
    AdminShell.jsx       Light sidebar + topbar shell (admin nav)
    AppShell.jsx         Picks PatientShell or AdminShell based on role
  context/
    AuthContext.jsx      login/signup + role
  pages/
    SignUp.jsx, Login.jsx
    PatientDashboard.jsx, Appointments.jsx, MedicalRecords.jsx, Payments.jsx
    AdminDashboard.jsx
    patient.css, admin.css, pages.css   Shared page styling
  App.jsx                Routes + Protected route guard
```
