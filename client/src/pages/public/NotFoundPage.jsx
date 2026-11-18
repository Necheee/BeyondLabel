import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Home, ArrowLeft } from 'lucide-react';
import Button from '../../components/common/Button';

export default function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-16">
      <div className="w-16 h-16 rounded-2xl bg-brand-50 text-brand-primary flex items-center justify-center mb-6 border border-brand-200">
        <Compass className="w-8 h-8" />
      </div>
      <h1 className="text-3xl font-extrabold text-stone-900 mb-2">Page Not Found</h1>
      <p className="text-sm text-stone-600 max-w-md mb-8">
        The page you are looking for might have been moved, renamed, or does not exist.
      </p>
      <div className="flex gap-3">
        <Link to="/">
          <Button variant="primary" leftIcon={<Home className="w-4 h-4" />}>
            Back to Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
