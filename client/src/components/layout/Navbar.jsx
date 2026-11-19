import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, HeartHandshake, Compass, Sparkles, BookOpen, LogIn, ChevronDown, Info } from 'lucide-react';
import Button from '../common/Button';
import MobileDrawer from './MobileDrawer';

export function Navbar({ onOpenAuthModal }) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [spacesDropdown, setSpacesDropdown] = useState(false);
  const location = useLocation();

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200/80 transition-all">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Brand Identity */}
          <Link to="/" className="flex items-center space-x-3 group cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-brand-primary/10 text-brand-primary flex items-center justify-center font-bold text-lg shadow-xs border border-brand-primary/20 group-hover:scale-105 transition-transform">
              BL
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-stone-900 group-hover:text-brand-primary transition-colors">
                Beyond Labels
              </span>
              <span className="hidden sm:block text-[11px] text-stone-500 font-medium -mt-0.5">
                Support & Education Platform
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1" aria-label="Main Navigation">
            <Link
              to="/"
              className={`px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                location.pathname === '/' ? 'text-brand-primary font-semibold bg-brand-50' : 'text-stone-700 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              Home
            </Link>

            <Link
              to="/about"
              className={`px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                location.pathname === '/about' ? 'text-brand-primary font-semibold bg-brand-50' : 'text-stone-700 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              About & Mission
            </Link>

            {/* Spaces Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setSpacesDropdown(!spacesDropdown)}
                onBlur={() => setTimeout(() => setSpacesDropdown(false), 200)}
                className={`px-3 py-2 rounded-xl text-sm font-medium transition-colors inline-flex items-center gap-1 cursor-pointer ${
                  ['/support', '/allies', '/learning'].includes(location.pathname)
                    ? 'text-brand-primary font-semibold bg-brand-50'
                    : 'text-stone-700 hover:text-stone-900 hover:bg-stone-100'
                }`}
                aria-expanded={spacesDropdown}
              >
                <span>Explore Spaces</span>
                <ChevronDown className="w-4 h-4 text-stone-400" />
              </button>

              {spacesDropdown && (
                <div className="absolute left-0 mt-2 w-72 bg-white rounded-2xl shadow-elevated border border-stone-200/80 p-2 z-50 animate-slide-down">
                  <Link
                    to="/support"
                    className="flex items-start gap-3 p-3 rounded-xl hover:bg-support-light transition-colors group cursor-pointer"
                  >
                    <div className="p-2 rounded-lg bg-support-light text-support group-hover:bg-white transition-colors">
                      <HeartHandshake className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm text-stone-900 group-hover:text-support-dark">
                        Support Space
                      </div>
                      <p className="text-xs text-stone-500 mt-0.5">
                        A quiet place for advice, boundaries & peace
                      </p>
                    </div>
                  </Link>

                  <Link
                    to="/allies"
                    className="flex items-start gap-3 p-3 rounded-xl hover:bg-allies-light transition-colors group cursor-pointer"
                  >
                    <div className="p-2 rounded-lg bg-allies-light text-allies group-hover:bg-white transition-colors">
                      <Compass className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm text-stone-900 group-hover:text-allies-dark">
                        Allies' Space
                      </div>
                      <p className="text-xs text-stone-500 mt-0.5">
                        Safe ways to back up friends & speak up
                      </p>
                    </div>
                  </Link>

                  <Link
                    to="/learning"
                    className="flex items-start gap-3 p-3 rounded-xl hover:bg-learning-light transition-colors group cursor-pointer"
                  >
                    <div className="p-2 rounded-lg bg-learning-light text-learning group-hover:bg-white transition-colors">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm text-stone-900 group-hover:text-learning-dark">
                        Learning & Change
                      </div>
                      <p className="text-xs text-stone-500 mt-0.5">
                        Seeing past quick judgments & stereotypes
                      </p>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            <Link
              to="/articles"
              className={`px-3 py-2 rounded-xl text-sm font-medium transition-colors inline-flex items-center gap-1.5 ${
                location.pathname.startsWith('/articles')
                  ? 'text-brand-primary font-semibold bg-brand-50'
                  : 'text-stone-700 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              <BookOpen className="w-4 h-4 text-stone-500" />
              <span>Guides & Advice</span>
            </Link>

            <Link
              to="/support#hotlines"
              className="px-3 py-2 rounded-xl text-sm font-medium text-stone-700 hover:text-stone-900 hover:bg-stone-100 transition-colors inline-flex items-center gap-1.5"
            >
              <span>Hotlines</span>
            </Link>
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden lg:flex items-center space-x-3">
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<LogIn className="w-4 h-4" />}
              onClick={() => onOpenAuthModal && onOpenAuthModal('login')}
            >
              Sign In
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => onOpenAuthModal && onOpenAuthModal('register')}
            >
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={() => setIsMobileOpen(true)}
              className="p-2 rounded-xl text-stone-600 hover:bg-stone-100 focus-visible:ring-2 focus-visible:ring-brand-500 transition-colors"
              aria-label="Open mobile menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <MobileDrawer
        isOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
        currentPath={location.pathname}
        onOpenAuthModal={onOpenAuthModal}
      />
    </>
  );
}

export default Navbar;
