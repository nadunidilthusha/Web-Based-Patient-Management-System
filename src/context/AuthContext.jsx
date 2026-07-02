import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

// Any email containing "admin" logs in as an administrator; everything else
// is treated as a patient. This is what drives the automatic redirect after
// login: admins land on /admin, patients land on /dashboard.
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = ({ email }) => {
    const isAdmin = email.trim().toLowerCase().includes('admin');
    const account = {
      name: isAdmin ? 'Dr. Amelia Cho' : email.split('@')[0] || 'Patient',
      email,
      role: isAdmin ? 'admin' : 'patient',
    };
    setUser(account);
    return account;
  };

  const signup = ({ name, email }) => {
    const isAdmin = email.trim().toLowerCase().includes('admin');
    const account = { name: name || 'New Patient', email, role: isAdmin ? 'admin' : 'patient' };
    setUser(account);
    return account;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
