import React, { useState } from 'react';
import EmergencyBanner from './EmergencyBanner';
import Navbar from './Navbar';
import Footer from './Footer';
import Modal from '../common/Modal';
import Input from '../common/Input';
import Button from '../common/Button';
import { Mail, Lock, User } from 'lucide-react';

export function Layout({ children }) {
  const [authModal, setAuthModal] = useState({ isOpen: false, mode: 'login' });

  const handleOpenAuth = (mode = 'login') => {
    setAuthModal({ isOpen: true, mode });
  };

  const handleCloseAuth = () => {
    setAuthModal({ isOpen: false, mode: 'login' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 text-stone-800">
      {/* 1. Emergency Crisis Banner */}
      <EmergencyBanner />

      {/* 2. Global Navbar */}
      <Navbar onOpenAuthModal={handleOpenAuth} />

      {/* 3. Main Page Content */}
      <main className="flex-1 flex flex-col">{children}</main>

      {/* 4. Global Footer */}
      <Footer />

      {/* Auth Demo Modal */}
      <Modal
        isOpen={authModal.isOpen}
        onClose={handleCloseAuth}
        title={authModal.mode === 'login' ? 'Welcome Back to Beyond Labels' : 'Create Your Confidential Account'}
        subtitle={
          authModal.mode === 'login'
            ? 'Sign in to access your saved resources and personal spaces.'
            : 'Registration is free. Your space memberships remain completely private by default.'
        }
        footer={
          <div className="flex items-center justify-between w-full">
            <button
              type="button"
              onClick={() => setAuthModal({ isOpen: true, mode: authModal.mode === 'login' ? 'register' : 'login' })}
              className="text-xs text-brand-700 hover:underline font-medium"
            >
              {authModal.mode === 'login' ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
            </button>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" onClick={handleCloseAuth}>
                Cancel
              </Button>
              <Button variant="primary" size="sm" onClick={handleCloseAuth}>
                {authModal.mode === 'login' ? 'Sign In' : 'Create Account'}
              </Button>
            </div>
          </div>
        }
      >
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          {authModal.mode === 'register' && (
            <Input
              label="Display Name / Nickname (Optional)"
              placeholder="e.g. HopeSeeker or your preferred pseudonym"
              leftIcon={<User className="w-4 h-4" />}
              helperText="You do not need to use your legal name. We respect your anonymity."
            />
          )}

          <Input
            label="Email Address"
            type="email"
            placeholder="you@example.com"
            required
            leftIcon={<Mail className="w-4 h-4" />}
            helperText="Used only for authentication and email verification."
          />

          <Input
            label="Password"
            type="password"
            placeholder="••••••••••••"
            required
            leftIcon={<Lock className="w-4 h-4" />}
            helperText={authModal.mode === 'register' ? 'Must be at least 8 characters long.' : undefined}
          />
        </form>
      </Modal>
    </div>
  );
}

export default Layout;
