import { useAuth } from '../context/AuthContext';
import PatientShell from './PatientShell';
import AdminShell from './AdminShell';

export default function AppShell({ children }) {
  const { user } = useAuth();
  const Shell = user?.role === 'admin' ? AdminShell : PatientShell;
  return <Shell>{children}</Shell>;
}
