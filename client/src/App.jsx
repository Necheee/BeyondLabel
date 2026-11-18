import React, { useState, useEffect } from 'react';
import { 
  HeartHandshake, 
  ShieldCheck, 
  Sparkles, 
  Compass, 
  Server, 
  CheckCircle2, 
  AlertCircle, 
  RefreshCw 
} from 'lucide-react';
import api from './services/api';

export default function App() {
  const [backendStatus, setBackendStatus] = useState({
    loading: true,
    connected: false,
    data: null,
    error: null,
  });

  const checkBackendHealth = async () => {
    setBackendStatus((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const res = await api.getHealth();
      setBackendStatus({
        loading: false,
        connected: true,
        data: res.data,
        error: null,
      });
    } catch (err) {
      setBackendStatus({
        loading: false,
        connected: false,
        data: null,
        error: err.message,
      });
    }
  };

  useEffect(() => {
    checkBackendHealth();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-50 via-white to-stone-100 text-stone-800 flex flex-col justify-between">
      {/* Top Header */}
      <header className="border-b border-stone-200/80 bg-white/80 backdrop-blur sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-brand-primary/10 text-brand-primary flex items-center justify-center font-bold text-xl shadow-sm border border-brand-primary/20">
              BL
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-stone-900">Beyond Labels</h1>
              <p className="text-xs text-stone-500 font-medium">Educational & Support Platform</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              Phase 1: Foundation Active
            </span>
          </div>
        </div>
      </header>

      {/* Main Content Hero */}
      <main className="max-w-6xl mx-auto px-4 py-12 flex-1 flex flex-col justify-center">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-50 border border-brand-200 text-brand-800 text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4 text-brand-600" />
            <span>Inclusive education, empathy & support</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-stone-950 mb-6 leading-tight">
            Moving beyond harmful stereotypes and reductive labels.
          </h2>
          <p className="text-lg md:text-xl text-stone-600 leading-relaxed font-normal">
            Beyond Labels educates without shaming, supports without pressuring, and empowers individuals and communities to champion positive social change.
          </p>
        </div>

        {/* The Three Core Spaces Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Support Space */}
          <div className="rounded-2xl p-6 bg-white border border-emerald-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-support"></div>
            <div className="w-12 h-12 rounded-xl bg-support-light text-support flex items-center justify-center mb-4">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-stone-900 mb-2">Support Space</h3>
            <p className="text-sm text-stone-600 mb-4 leading-relaxed">
              A private, compassionate sanctuary providing practical coping guidance, boundaries education, and verified Nigerian support resources.
            </p>
            <div className="text-xs font-semibold text-support inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span>Strict Privacy by Default</span>
            </div>
          </div>

          {/* Allies Space */}
          <div className="rounded-2xl p-6 bg-white border border-blue-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-allies"></div>
            <div className="w-12 h-12 rounded-xl bg-allies-light text-allies flex items-center justify-center mb-4">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-stone-900 mb-2">Allies' Space</h3>
            <p className="text-sm text-stone-600 mb-4 leading-relaxed">
              Equips individuals with actionable tools for active listening, safe bystander intervention, de-escalation, and constructive allyship.
            </p>
            <div className="text-xs font-semibold text-allies inline-flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              <span>Scenario-Based Learning</span>
            </div>
          </div>

          {/* Learning & Change Space */}
          <div className="rounded-2xl p-6 bg-white border border-purple-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-learning"></div>
            <div className="w-12 h-12 rounded-xl bg-learning-light text-learning flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-stone-900 mb-2">Learning & Change</h3>
            <p className="text-sm text-stone-600 mb-4 leading-relaxed">
              Explores how social labels, biases, and systemic attitudes form—inviting critical reflection, empathy, and positive cultural transformation.
            </p>
            <div className="text-xs font-semibold text-learning inline-flex items-center gap-1.5">
              <Compass className="w-4 h-4" />
              <span>Exploratory & Reflective</span>
            </div>
          </div>
        </div>

        {/* Backend Connection Diagnostic Card */}
        <div className="bg-stone-900 text-white rounded-2xl p-6 shadow-lg border border-stone-800">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-stone-800 pb-4 mb-4">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-lg bg-stone-800 text-brand-300">
                <Server className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-white text-base">Backend API Healthcheck</h4>
                <p className="text-xs text-stone-400">Verifies communication between Client and Server</p>
              </div>
            </div>
            <button
              onClick={checkBackendHealth}
              disabled={backendStatus.loading}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-medium transition-colors border border-stone-700 disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${backendStatus.loading ? 'animate-spin' : ''}`} />
              <span>Test Connection</span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            {backendStatus.loading ? (
              <div className="flex items-center gap-2 text-stone-400 text-sm">
                <RefreshCw className="w-4 h-4 animate-spin text-brand-400" />
                <span>Pinging `/api/health`...</span>
              </div>
            ) : backendStatus.connected ? (
              <div className="flex items-center gap-2 text-emerald-400 text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <span>
                  <strong>Server Operational:</strong> {backendStatus.data?.name} ({backendStatus.data?.environment} mode)
                </span>
              </div>
            ) : (
              <div className="flex items-start gap-2 text-amber-300 text-sm">
                <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold">Backend server offline:</span> Run `npm run dev` in the `server` directory.
                  {backendStatus.error && (
                    <p className="text-xs text-stone-400 mt-1">Detail: {backendStatus.error}</p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-stone-200 bg-white py-6">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-2">
          <span>&copy; {new Date().getFullYear()} Beyond Labels. All rights reserved.</span>
          <span className="font-medium text-stone-600">Built with React, Vite, Tailwind CSS, Express & Prisma</span>
        </div>
      </footer>
    </div>
  );
}
