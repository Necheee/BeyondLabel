import React, { useEffect } from 'react';
import { X, HeartHandshake, Compass, Sparkles, BookOpen, LogIn, UserPlus, PhoneCall } from 'lucide-react';

export function MobileDrawer({ isOpen, onClose, currentPath = '/' }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-stone-950/60 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div className="relative w-full max-w-xs bg-white h-full shadow-2xl flex flex-col justify-between z-10 animate-slide-down">
        <div>
          {/* Header */}
          <div className="p-4 border-b border-stone-200 flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-brand-primary/10 text-brand-primary flex items-center justify-center font-bold text-base border border-brand-primary/20">
                BL
              </div>
              <span className="font-bold text-stone-900 text-base">Beyond Labels</span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-stone-400 hover:text-stone-600 hover:bg-stone-100 transition-colors"
              aria-label="Close navigation"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1">
            <a
              href="/"
              onClick={onClose}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm transition-colors ${
                currentPath === '/' ? 'bg-brand-50 text-brand-900 font-semibold' : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-brand-primary"></span>
              <span>Home & Overview</span>
            </a>

            <div className="pt-3 pb-1">
              <span className="text-[11px] font-bold text-stone-400 uppercase tracking-wider px-3">
                The Three Spaces
              </span>
            </div>

            <a
              href="#support-space"
              onClick={onClose}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm text-stone-700 hover:bg-support-light hover:text-support-dark transition-colors group"
            >
              <HeartHandshake className="w-4 h-4 text-support group-hover:scale-110 transition-transform" />
              <span>Support Space</span>
            </a>

            <a
              href="#allies-space"
              onClick={onClose}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm text-stone-700 hover:bg-allies-light hover:text-allies-dark transition-colors group"
            >
              <Compass className="w-4 h-4 text-allies group-hover:scale-110 transition-transform" />
              <span>Allies' Space</span>
            </a>

            <a
              href="#learning-space"
              onClick={onClose}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm text-stone-700 hover:bg-learning-light hover:text-learning-dark transition-colors group"
            >
              <Sparkles className="w-4 h-4 text-learning group-hover:scale-110 transition-transform" />
              <span>Learning & Change</span>
            </a>

            <div className="pt-3 pb-1">
              <span className="text-[11px] font-bold text-stone-400 uppercase tracking-wider px-3">
                Resources
              </span>
            </div>

            <a
              href="#directory"
              onClick={onClose}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm text-stone-700 hover:bg-stone-100 transition-colors"
            >
              <BookOpen className="w-4 h-4 text-stone-500" />
              <span>Support Directory (Nigeria)</span>
            </a>

            <a
              href="tel:112"
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl font-semibold text-sm text-red-700 bg-red-50 hover:bg-red-100 transition-colors mt-2"
            >
              <PhoneCall className="w-4 h-4 text-red-600" />
              <span>Emergency Crisis: Call 112</span>
            </a>
          </nav>
        </div>

        {/* Auth CTA Footer */}
        <div className="p-4 border-t border-stone-200 bg-stone-50/80 space-y-2">
          <button
            onClick={onClose}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-brand-primary hover:bg-brand-800 text-white shadow-sm transition-colors"
          >
            <UserPlus className="w-4 h-4" />
            <span>Create Account</span>
          </button>
          <button
            onClick={onClose}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-stone-700 hover:bg-stone-200/60 transition-colors"
          >
            <LogIn className="w-4 h-4" />
            <span>Sign In</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default MobileDrawer;
