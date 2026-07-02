# MediCare — React UI

A patient/admin healthcare portal UI: Sign up, Log in, Patient Dashboard, Appointment
Booking, Medical Records, Payments, and Admin Dashboard — all sharing one sidebar +
topbar shell so the UI stays consistent across every page.

## Role-based auto-forward

There's no backend here, so "role" is simulated: on Sign up or Log in, any email
containing `admin` (e.g. `admin@medicare.com`) becomes an **admin** account and is
sent to `/admin`. Any other email is a **patient** account and is sent to `/dashboard`.
This logic lives in `src/context/AuthContext.jsx` and `src/App.jsx` (`Protected`
component) — swap it for a real API call when you wire up a backend.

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
  components/       Logo, AuthLayout, DashboardLayout (sidebar + topbar shell)
  context/          AuthContext (login/signup + role)
  pages/            SignUp, Login, PatientDashboard, Appointments,
                     MedicalRecords, Payments, AdminDashboard
```
