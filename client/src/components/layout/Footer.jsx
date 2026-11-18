import React from 'react';
import { HeartHandshake, Compass, Sparkles, Shield, AlertTriangle, ExternalLink } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300 pt-14 pb-8 border-t border-stone-800 text-sm">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-brand-primary/20 text-brand-300 flex items-center justify-center font-bold text-lg border border-brand-primary/30">
                BL
              </div>
              <span className="text-xl font-bold tracking-tight text-white">Beyond Labels</span>
            </div>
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
                <a
                  href="#support-space"
                  className="hover:text-white transition-colors flex items-center gap-2 text-stone-300"
                >
                  <HeartHandshake className="w-3.5 h-3.5 text-support" />
                  <span>Support Space</span>
                </a>
              </li>
              <li>
                <a
                  href="#allies-space"
                  className="hover:text-white transition-colors flex items-center gap-2 text-stone-300"
                >
                  <Compass className="w-3.5 h-3.5 text-allies" />
                  <span>Allies' Space</span>
                </a>
              </li>
              <li>
                <a
                  href="#learning-space"
                  className="hover:text-white transition-colors flex items-center gap-2 text-stone-300"
                >
                  <Sparkles className="w-3.5 h-3.5 text-learning" />
                  <span>Learning & Change</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Support Directory */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Directory
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-stone-400">
              <li>
                <a href="#directory" className="hover:text-white transition-colors">
                  Nigerian Crisis Lines
                </a>
              </li>
              <li>
                <a href="#directory" className="hover:text-white transition-colors">
                  Mental Health Clinics
                </a>
              </li>
              <li>
                <a href="#directory" className="hover:text-white transition-colors">
                  Legal Aid & Advocacy
                </a>
              </li>
              <li>
                <a href="#directory" className="hover:text-white transition-colors">
                  GBV Support Centers
                </a>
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
                <a href="#report-concern" className="hover:text-white transition-colors text-amber-300/90 flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Report a Concern</span>
                </a>
              </li>
              <li>
                <a href="#privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#terms" className="hover:text-white transition-colors">
                  Terms of Use
                </a>
              </li>
              <li>
                <a href="#safeguarding" className="hover:text-white transition-colors">
                  Safeguarding Protocols
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Medical & Crisis Disclaimer */}
        <div className="p-4 rounded-xl bg-stone-800/60 border border-stone-800 text-[11px] text-stone-400 leading-relaxed mb-8 flex items-start gap-3">
          <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
          <div>
            <strong>Disclaimer:</strong> Beyond Labels is an educational and peer-guidance platform, not a healthcare provider or suicide hotline. The resources listed in our directory are provided for informational convenience. If you or someone you know is in imminent danger, please contact local emergency authorities (112 in Nigeria) immediately.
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
