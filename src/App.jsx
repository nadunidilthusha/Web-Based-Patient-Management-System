import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import SignUp from './pages/SignUp';
import Login from './pages/Login';
import PatientDashboard from './pages/PatientDashboard';
import Appointments from './pages/Appointments';
import MedicalRecords from './pages/MedicalRecords';
import Payments from './pages/Payments';
import AdminDashboard from './pages/AdminDashboard';
import PatientShell from './components/PatientShell';
import AdminShell from './components/AdminShell';
import AppShell from './components/AppShell';

function ComingSoon({ title }) {
  return (
    <AppShell>
      <div className="pd-page-head">
        <h1>{title}</h1>
        <p className="pd-breadcrumb">This page isn't part of the current build yet.</p>
      </div>
    </AppShell>
  );
}

function AdminComingSoon({ title }) {
  return (
    <AdminShell>
      <div className="pd-page-head">
        <h1>{title}</h1>
        <p className="pd-breadcrumb">This page isn't part of the current build yet.</p>
      </div>
    </AdminShell>
  );
}

// Guards a route so only a logged-in user of the right role can see it.
// Anyone else is auto-forwarded: signed-out users go to /login, and a
// patient trying to open /admin (or vice versa) is bounced to their own
// dashboard instead of an error page.
function Protected({ role, children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) {
    return <Navigate to={user.role === 'admin' ? '/admin' : '/dashboard'} replace />;
  }
  return children;
}

function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/" element={<Navigate to={user ? (user.role === 'admin' ? '/admin' : '/dashboard') : '/login'} replace />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/login" element={<Login />} />

      <Route path="/dashboard" element={<Protected role="patient"><PatientDashboard /></Protected>} />
      <Route path="/admin" element={<Protected role="admin"><AdminDashboard /></Protected>} />
      <Route path="/admin/patients" element={<Protected role="admin"><AdminComingSoon title="Patients" /></Protected>} />
      <Route path="/admin/doctors" element={<Protected role="admin"><AdminComingSoon title="Doctors" /></Protected>} />
      <Route path="/admin/lab-reports" element={<Protected role="admin"><AdminComingSoon title="Lab Reports" /></Protected>} />
      <Route path="/admin/users" element={<Protected role="admin"><AdminComingSoon title="Users" /></Protected>} />

      {/* Shared across both roles */}
      <Route path="/appointments" element={<Protected><Appointments /></Protected>} />
      <Route path="/records" element={<Protected><MedicalRecords /></Protected>} />
      <Route path="/payments" element={<Protected><Payments /></Protected>} />
      <Route path="/messages" element={<Protected><ComingSoon title="Messages" /></Protected>} />
      <Route path="/settings" element={<Protected><ComingSoon title="Settings" /></Protected>} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}
