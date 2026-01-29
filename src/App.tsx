import React, { useState, useEffect } from 'react';
import { CheckCircle, Clock } from 'lucide-react';

// Import types
import { Seeker, Recruiter, SeekerFormData, RecruiterFormData, Notification } from './types';

// Import mock data
import { INITIAL_SEEKERS, INITIAL_RECRUITERS } from './Data/mockData';
import PublicLayout from './layout/PublicLayout';
import LandingPage from './pages/LandingPage';
import SeekerStatus from './pages/SeekerStatus';
import AdminDashboard from './pages/AdminDashboard';
import AdminLogin from './pages/AdminLogin';
import SeekerRegistration from './pages/SeekerRegistration';
import RecruiterRegistration from './pages/RecruiterRegistration';

// Import UI components

// Import page components

export default function App() {
  // --- Global State ---
  const [view, setView] = useState('home');
  const [seekers, setSeekers] = useState<Seeker[]>(INITIAL_SEEKERS);
  const [recruiters, setRecruiters] = useState<Recruiter[]>(INITIAL_RECRUITERS);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [notification, setNotification] = useState<Notification | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  // --- Theme Toggle ---
  useEffect(() => {
    // Check system preference on load
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
    }
  }, []);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // --- Handlers ---
  const showNotification = (msg: string, type: 'success' | 'pending' = 'success') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleSeekerRegister = (data: SeekerFormData) => {
    const newSeeker: Seeker = { id: Date.now(), ...data, status: 'Submitted', phone: data.phone };
    setSeekers([newSeeker, ...seekers]);
    showNotification("Registration Successful!");
    setView('seeker-status');
  };

  const handleRecruiterRegister = (data: RecruiterFormData) => {
    const newRecruiter: Recruiter = { id: Date.now(), ...data, status: 'Pending' };
    setRecruiters([newRecruiter, ...recruiters]);
    showNotification("Waiting for Admin Approval", "pending");
    setView('home');
  };

  const updateSeekerStatus = (id: number, status: string) => {
    setSeekers(seekers.map(s => s.id === id ? { ...s, status: status as Seeker['status'] } : s));
  };

  const updateRecruiterStatus = (id: number, status: string) => {
    setRecruiters(recruiters.map(r => r.id === id ? { ...r, status: status as Recruiter['status'] } : r));
  };

  // --- Render Router Logic ---
  const renderView = () => {
    switch (view) {
      case 'home':
        return (
          <PublicLayout
            theme={theme}
            mobileMenuOpen={mobileMenuOpen}
            setMobileMenuOpen={setMobileMenuOpen}
            setView={setView}
            toggleTheme={toggleTheme}
            setTheme={setTheme}
          >
            <LandingPage navigate={setView} theme={theme} />
          </PublicLayout>
        );
      case 'seeker-reg':
        return (
          <PublicLayout
            theme={theme}
            mobileMenuOpen={mobileMenuOpen}
            setMobileMenuOpen={setMobileMenuOpen}
            setView={setView}
            toggleTheme={toggleTheme}
            setTheme={setTheme}
          >
            <SeekerRegistration onRegister={handleSeekerRegister} navigate={setView} theme={theme} />
          </PublicLayout>
        );
      case 'recruiter-reg':
        return (
          <PublicLayout
            theme={theme}
            mobileMenuOpen={mobileMenuOpen}
            setMobileMenuOpen={setMobileMenuOpen}
            setView={setView}
            toggleTheme={toggleTheme}
            setTheme={setTheme}
          >
            <RecruiterRegistration onRegister={handleRecruiterRegister} navigate={setView} theme={theme} />
          </PublicLayout>
        );
      case 'seeker-status':
        return (
          <PublicLayout
            theme={theme}
            mobileMenuOpen={mobileMenuOpen}
            setMobileMenuOpen={setMobileMenuOpen}
            setView={setView}
            toggleTheme={toggleTheme}
            setTheme={setTheme}
          >
            <SeekerStatus seekers={seekers} navigate={setView} theme={theme} />
          </PublicLayout>
        );
      case 'admin-login':
        return (
          <div className={theme === 'dark' ? 'dark' : ''}>
            <AdminLogin onLogin={() => { setIsAdminLoggedIn(true); setView('admin-dashboard'); }} theme={theme} />
          </div>
        );
      case 'admin-dashboard':
        return (
          <div className={theme === 'dark' ? 'dark' : ''}>
            {isAdminLoggedIn ? (
              <AdminDashboard
                seekers={seekers}
                recruiters={recruiters}
                updateSeekerStatus={updateSeekerStatus}
                updateRecruiterStatus={updateRecruiterStatus}
                logout={() => { setIsAdminLoggedIn(false); setView('home'); }}
              />
            ) : (
              <AdminLogin onLogin={() => { setIsAdminLoggedIn(true); setView('admin-dashboard'); }} />
            )}
          </div>
        );
      default:
        return (
          <PublicLayout
            theme={theme}
            mobileMenuOpen={mobileMenuOpen}
            setMobileMenuOpen={setMobileMenuOpen}
            setView={setView}
            toggleTheme={toggleTheme}
            setTheme={setTheme}
          >
            <LandingPage navigate={setView} theme={theme} />
          </PublicLayout>
        );
    }
  };

  return (
    <div className={theme}>
      {notification && (
        <div className={`fixed top-24 right-6 z-[60] px-6 py-4 rounded-2xl shadow-2xl text-white font-bold tracking-wide animate-bounce flex items-center gap-3 ${notification.type === 'pending' ? 'bg-amber-500 shadow-amber-500/40' : 'bg-emerald-500 shadow-emerald-500/40'}`}>
          {notification.type === 'pending' ? <Clock className="w-5 h-5" /> : <CheckCircle className="w-5 h-5" />}
          {notification.msg}
        </div>
      )}
      {renderView()}
    </div>
  );
}