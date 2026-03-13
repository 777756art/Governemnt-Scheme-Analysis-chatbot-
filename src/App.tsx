import { useState } from 'react';
import type { Language } from './data/translations';
import SplashScreen from './components/SplashScreen';
import RoleSelectionScreen from './components/RoleSelectionScreen';
import AuthScreen from './components/AuthScreen';
import SchemesChatbot from './components/SchemesChatbot';
import OfficialDashboard from './components/OfficialDashboard';

interface User {
  name: string;
  email: string;
  role: 'citizen' | 'official';
}

export function App() {
  const [language, setLanguage] = useState<Language | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [selectedRole, setSelectedRole] = useState<'citizen' | 'official' | null>(null);

  if (!language) {
    return <SplashScreen onLanguageSelect={setLanguage} />;
  }

  if (!selectedRole) {
    return <RoleSelectionScreen language={language} onRoleSelect={setSelectedRole} />;
  }

  if (!user) {
    return <AuthScreen language={language} role={selectedRole} onAuthSuccess={(userData) => setUser({ ...userData, role: selectedRole })} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      {user.role === 'official' ? (
        <OfficialDashboard language={language} user={user} onLogout={() => setUser(null)} />
      ) : (
        <SchemesChatbot language={language} user={user} onLogout={() => setUser(null)} />
      )}
    </div>
  );
}
