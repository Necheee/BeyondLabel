import React from 'react';
import { Link } from 'react-router-dom';
import { HeartHandshake, Compass, Sparkles, Shield, AlertTriangle, ExternalLink, Info } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300 pt-14 pb-8 border-t border-stone-800 text-sm">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 rounded-xl bg-brand-primary/20 text-brand-300 flex items-center justify-center font-bold text-lg border border-brand-primary/30 group-hover:scale-105 transition-transform">
                BL
              </div>
              <span className="text-xl font-bold tracking-tight text-white group-hover:text-brand-300 transition-colors">Beyond Labels</span>
            </Link>
            <p className="text-stone-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              An inclusive educational and support platform designed to address bullying, rejection, discrimination, harmful stereotypes, and social exclusion without shaming.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs text-stone-400">
              <Shield className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>Strict Privacy by Default & Zero Direct Messaging Policy</span>
            </div>
          </div>

          {/* The Three Spaces */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Core Spaces
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link
                  to="/support"
                  className="hover:text-white transition-colors flex items-center gap-2 text-stone-300"
                >
                  <HeartHandshake className="w-3.5 h-3.5 text-support" />
                  <span>Support Space</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/allies"
                  className="hover:text-white transition-colors flex items-center gap-2 text-stone-300"
                >
                  <Compass className="w-3.5 h-3.5 text-allies" />
                  <span>Allies' Space</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/learning"
                  className="hover:text-white transition-colors flex items-center gap-2 text-stone-300"
                >
                  <Sparkles className="w-3.5 h-3.5 text-learning" />
                  <span>Learning & Change</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:text-white transition-colors flex items-center gap-2 text-stone-300"
                >
                  <Info className="w-3.5 h-3.5 text-stone-400" />
                  <span>About & Mission</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Support Directory */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Directory (Nigeria)
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-stone-400">
              <li>
                <Link to="/support#directory" className="hover:text-white transition-colors">
                  National Emergency (112)
                </Link>
              </li>
              <li>
                <Link to="/support#directory" className="hover:text-white transition-colors">
                  Suicide Prevention Lines
                </Link>
              </li>
              <li>
                <Link to="/support#directory" className="hover:text-white transition-colors">
                  Legal Aid & Advocacy
                </Link>
              </li>
              <li>
                <Link to="/support#directory" className="hover:text-white transition-colors">
                  GBV Support & Shelters
                </Link>
              </li>
            </ul>
          </div>

          {/* Governance & Safety */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Safety & Trust
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-stone-400">
              <li>
                <Link to="/about" className="hover:text-white transition-colors text-amber-300/90 flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Safeguarding Standards</span>
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  Privacy by Default Policy
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  Non-Shaming Code of Ethics
                </Link>
              </li>
              <li>
                <a href="tel:112" className="hover:text-white transition-colors text-red-400 font-semibold">
                  Emergency: Call 112
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Medical & Crisis Disclaimer */}
        <div className="p-4 rounded-xl bg-stone-800/60 border border-stone-800 text-[11px] text-stone-400 leading-relaxed mb-8 flex items-start gap-3">
          <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
          <div>
            <strong>Disclaimer:</strong> Beyond Labels is an educational and peer-guidance platform, not a hospital or emergency hotline. If you or someone you know is in immediate life-threatening danger, please contact local emergency authorities (112 in Nigeria) immediately.
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-stone-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <div>
            &copy; {new Date().getFullYear()} Beyond Labels. Designed for positive social change.
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-stone-400">Version 1.0 Release Blueprint</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
