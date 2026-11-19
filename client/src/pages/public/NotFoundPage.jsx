import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Home, Heart, Sparkles } from 'lucide-react';
import Button from '../../components/common/Button';

export default function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 py-16 bg-gradient-to-b from-amber-50/40 via-white to-slate-50">
      <div className="w-20 h-20 rounded-3xl bg-amber-100 text-amber-600 flex items-center justify-center mb-6 border border-amber-200 shadow-soft">
        <Compass className="w-10 h-10" />
      </div>
      <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider mb-3">
        404 • Lost Your Way?
      </span>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">
        Oops! We couldn't find that page.
      </h1>
      <p className="text-sm sm:text-base text-slate-600 max-w-md mb-8 leading-relaxed">
        Don't worry, you haven't broken anything. The link might be outdated or typed incorrectly. Let's guide you back to safety.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link to="/">
          <Button variant="primary" size="md" leftIcon={<Home className="w-4 h-4" />}>
            Back to Homepage
          </Button>
        </Link>
        <Link to="/support">
          <Button variant="outline" size="md" leftIcon={<Heart className="w-4 h-4 text-emerald-600" />}>
            Visit Support Space
          </Button>
        </Link>
      </div>
    </div>
  );
}
