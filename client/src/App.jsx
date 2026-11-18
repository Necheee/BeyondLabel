import React, { useState, useEffect } from 'react';
import { 
  HeartHandshake, 
  Compass, 
  Sparkles, 
  ShieldCheck, 
  Server, 
  CheckCircle2, 
  AlertCircle, 
  RefreshCw,
  Search,
  Send,
  Eye,
  BellRing,
  Layers,
  ArrowRight
} from 'lucide-react';
import Layout from './components/layout/Layout';
import Button from './components/common/Button';
import Card, { CardHeader, CardBody, CardFooter } from './components/common/Card';
import Badge from './components/common/Badge';
import Input from './components/common/Input';
import Textarea from './components/common/Textarea';
import Alert from './components/common/Alert';
import Modal from './components/common/Modal';
import { ToastProvider, useToast } from './context/ToastContext';
import api from './services/api';

function MainAppContent() {
  const { showToast } = useToast();
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [sampleAlertVisible, setSampleAlertVisible] = useState(true);
  const [buttonLoading, setButtonLoading] = useState(false);

  // Backend Health State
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
      showToast('Connected to Beyond Labels API', 'success');
    } catch (err) {
      setBackendStatus({
        loading: false,
        connected: false,
        data: null,
        error: err.message,
      });
      showToast('Backend connection check failed', 'error');
    }
  };

  useEffect(() => {
    checkBackendHealth();
  }, []);

  const triggerLoadingDemo = () => {
    setButtonLoading(true);
    setTimeout(() => {
      setButtonLoading(false);
      showToast('Action completed successfully!', 'success');
    }, 1500);
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-16 md:py-20 px-4 max-w-6xl mx-auto w-full">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-50 border border-brand-200 text-brand-800 text-xs sm:text-sm font-medium mb-6 animate-fade-in">
            <Sparkles className="w-4 h-4 text-brand-600" />
            <span>Inclusive education, emotional support & active allyship</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-stone-950 mb-6 leading-tight">
            Moving beyond stereotypes, rejection, and labels.
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-stone-600 leading-relaxed max-w-2xl mx-auto mb-8 font-normal">
            Beyond Labels is a sanctuary and learning platform that combines non-judgmental guidance, interactive empathy-building, and verified support resources.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight className="w-4 h-4" />}
              onClick={() => showToast('Welcome to Beyond Labels!', 'info')}
            >
              Explore the Spaces
            </Button>
            <Button
              variant="outline"
              size="lg"
              leftIcon={<Search className="w-4 h-4" />}
              onClick={() => showToast('Opening Nigerian Support Directory...', 'info')}
            >
              Find Local Support
            </Button>
          </div>
        </div>
      </section>

      {/* The Three Core Spaces Section */}
      <section className="py-12 bg-white border-y border-stone-200/80 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <Badge variant="brand" size="md">Core Architecture</Badge>
            <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 mt-2 mb-3">
              Three Dedicated Spaces. One Unified Sanctuary.
            </h2>
            <p className="text-sm text-stone-600">
              Each space serves a distinct pedagogical and supportive purpose while maintaining complete brand unity and accessibility.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Support Space */}
            <Card spaceAccent="support" hoverable id="support-space">
              <CardBody className="flex flex-col h-full justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-support-light text-support flex items-center justify-center mb-4">
                    <HeartHandshake className="w-6 h-6" />
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-xl font-bold text-stone-900">Support Space</h3>
                    <Badge variant="support" dot>Private</Badge>
                  </div>
                  <p className="text-sm text-stone-600 leading-relaxed mb-4">
                    A safe, compassionate environment for individuals experiencing bullying, discrimination, or social exclusion. Features boundary guides, coping resources, and our vetted directory.
                  </p>
                </div>
                <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                  <div className="text-xs font-semibold text-support-dark flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Confidential by default</span>
                  </div>
                  <Button variant="support" size="sm">Enter Space</Button>
                </div>
              </CardBody>
            </Card>

            {/* Allies' Space */}
            <Card spaceAccent="allies" hoverable id="allies-space">
              <CardBody className="flex flex-col h-full justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-allies-light text-allies flex items-center justify-center mb-4">
                    <Compass className="w-6 h-6" />
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-xl font-bold text-stone-900">Allies' Space</h3>
                    <Badge variant="allies" dot>Active</Badge>
                  </div>
                  <p className="text-sm text-stone-600 leading-relaxed mb-4">
                    Learn how to listen without dismissing, intervene safely as a bystander, and translate empathy into effective, non-performative support through real-world scenarios.
                  </p>
                </div>
                <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                  <div className="text-xs font-semibold text-allies-dark flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4" />
                    <span>Scenario Exercises</span>
                  </div>
                  <Button variant="allies" size="sm">Enter Space</Button>
                </div>
              </CardBody>
            </Card>

            {/* Learning and Change Space */}
            <Card spaceAccent="learning" hoverable id="learning-space">
              <CardBody className="flex flex-col h-full justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-learning-light text-learning flex items-center justify-center mb-4">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-xl font-bold text-stone-900">Learning & Change</h3>
                    <Badge variant="learning" dot>Reflective</Badge>
                  </div>
                  <p className="text-sm text-stone-600 leading-relaxed mb-4">
                    Examine cognitive biases, unlearn harmful social stereotypes, and explore diverse lived realities through engaging, reflective, non-shaming educational modules.
                  </p>
                </div>
                <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                  <div className="text-xs font-semibold text-learning-dark flex items-center gap-1.5">
                    <Compass className="w-4 h-4" />
                    <span>Deep Reflection</span>
                  </div>
                  <Button variant="learning" size="sm">Enter Space</Button>
                </div>
              </CardBody>
            </Card>
          </div>
        </div>
      </section>

      {/* Phase 2: Design System & UI Components Gallery */}
      <section className="py-16 px-4 max-w-6xl mx-auto w-full">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2.5 rounded-xl bg-brand-primary/10 text-brand-primary">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-bold text-stone-900">Phase 2: Design System & Primitives</h2>
              <Badge variant="success">Fully Implemented</Badge>
            </div>
            <p className="text-xs sm:text-sm text-stone-500">
              Interactive test bench for the core UI primitives, color tokens, and accessible interactive patterns.
            </p>
          </div>
        </div>

        <div className="space-y-8">
          {/* 1. Button Variants & States */}
          <Card>
            <CardHeader
              title="Button Component Hierarchy"
              subtitle="All variants support sizes (sm, md, lg), loading spinners, left/right icons, and accessible states."
            />
            <CardBody className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary">Brand Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="danger">Danger</Button>
                <Button variant="support">Support Space</Button>
                <Button variant="allies">Allies' Space</Button>
                <Button variant="learning">Learning Space</Button>
              </div>

              <div className="pt-3 border-t border-stone-100 flex flex-wrap items-center gap-3">
                <Button
                  variant="primary"
                  loading={buttonLoading}
                  onClick={triggerLoadingDemo}
                >
                  {buttonLoading ? 'Processing...' : 'Click for Loading State'}
                </Button>
                <Button variant="secondary" disabled>Disabled State</Button>
                <Button
                  variant="outline"
                  leftIcon={<BellRing className="w-4 h-4" />}
                  onClick={() => showToast('Triggered accessible notification toast!', 'info')}
                >
                  Trigger Toast
                </Button>
                <Button
                  variant="primary"
                  leftIcon={<Eye className="w-4 h-4" />}
                  onClick={() => setDemoModalOpen(true)}
                >
                  Open Preview Modal
                </Button>
              </div>
            </CardBody>
          </Card>

          {/* 2. Badge & Space Indicator Showcase */}
          <Card>
            <CardHeader
              title="Badges & Visual Space Indicators"
              subtitle="Compact pills for categorization, space affiliation, and status notification."
            />
            <CardBody className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="default">Default</Badge>
                <Badge variant="brand">Brand</Badge>
                <Badge variant="support" dot>Support Space</Badge>
                <Badge variant="allies" dot>Allies' Space</Badge>
                <Badge variant="learning" dot>Learning & Change</Badge>
                <Badge variant="success" dot>Active</Badge>
                <Badge variant="warning">In Review</Badge>
                <Badge variant="danger">Suspended</Badge>
                <Badge variant="outline">Outline Pill</Badge>
              </div>
            </CardBody>
          </Card>

          {/* 3. Form Inputs & Textarea */}
          <Card>
            <CardHeader
              title="Accessible Form Controls"
              subtitle="Includes floating labels, error validations, icon adornments, and helper copy."
            />
            <CardBody className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <Input
                  label="Standard Input"
                  placeholder="e.g. Enter a keyword or title"
                  helperText="Standard input field with helper text."
                />
                <Input
                  label="Search with Icon"
                  placeholder="Search educational articles..."
                  leftIcon={<Search className="w-4 h-4" />}
                />
              </div>
              <div className="space-y-4">
                <Input
                  label="Input with Validation Error"
                  defaultValue="invalid-format"
                  error="Please enter a valid format for this field."
                />
                <Textarea
                  label="Reflection Input (Textarea)"
                  placeholder="Describe how a recent interaction made you reflect on personal assumptions..."
                  maxLength={300}
                  helperText="Your personal reflections are private."
                />
              </div>
            </CardBody>
          </Card>

          {/* 4. Alert Variants */}
          <Card>
            <CardHeader
              title="Alert Banners"
              subtitle="Contextual notification messages with distinct visual weights and dismiss triggers."
            />
            <CardBody className="space-y-3">
              {sampleAlertVisible && (
                <Alert
                  type="info"
                  title="Privacy Safeguard Active"
                  onDismiss={() => setSampleAlertVisible(false)}
                >
                  Membership in the Support Space is private by default. Your participation will never be exposed to other members.
                </Alert>
              )}
              <Alert type="success" title="Email Verified Successfully">
                Your account is confirmed and you now have full access to personal dashboards and bookmarking.
              </Alert>
              <Alert type="warning" title="Safeguarding Advisory">
                Never share sensitive banking passwords or personal home addresses in any public submission.
              </Alert>
              <Alert type="error" title="Access Notice">
                This administrative feature requires elevated permissions.
              </Alert>
            </CardBody>
          </Card>

          {/* 5. Backend Diagnostic Widget */}
          <div className="bg-stone-900 text-white rounded-2xl p-6 shadow-soft border border-stone-800">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-stone-800 pb-4 mb-4">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 rounded-lg bg-stone-800 text-brand-300">
                  <Server className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-base">Backend API Live Healthcheck</h4>
                  <p className="text-xs text-stone-400">Verifies communication between Client and Server</p>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="text-stone-200 border-stone-700 hover:bg-stone-800 hover:text-white"
                leftIcon={<RefreshCw className={`w-3.5 h-3.5 ${backendStatus.loading ? 'animate-spin' : ''}`} />}
                onClick={checkBackendHealth}
                disabled={backendStatus.loading}
              >
                Ping Server
              </Button>
            </div>

            <div className="flex items-center gap-3">
              {backendStatus.loading ? (
                <div className="flex items-center gap-2 text-stone-400 text-sm">
                  <RefreshCw className="w-4 h-4 animate-spin text-brand-400" />
                  <span>Connecting to `/api/health`...</span>
                </div>
              ) : backendStatus.connected ? (
                <div className="flex items-center gap-2 text-emerald-400 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                  <span>
                    <strong>Server Live:</strong> {backendStatus.data?.name} — {backendStatus.data?.environment} mode
                  </span>
                </div>
              ) : (
                <div className="flex items-start gap-2 text-amber-300 text-sm">
                  <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold">Backend offline:</span> Ensure `npm run dev` is running in the `server` directory.
                    {backendStatus.error && (
                      <p className="text-xs text-stone-400 mt-1">Detail: {backendStatus.error}</p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Demo Modal */}
      <Modal
        isOpen={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
        title="Interactive Dialog Preview"
        subtitle="This accessible dialog traps focus, supports Escape key closure, and renders clean backdrop blurs."
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setDemoModalOpen(false)}>
              Close
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                setDemoModalOpen(false);
                showToast('Confirmed action inside preview modal!', 'success');
              }}
            >
              Confirm Action
            </Button>
          </>
        }
      >
        <div className="space-y-4 text-sm text-stone-600 leading-relaxed">
          <p>
            Beyond Labels modals are designed according to WAI-ARIA dialog practices. They automatically prevent body background scrolling while open, maintain high-contrast legibility, and provide clean header and footer action bars.
          </p>
          <Alert type="info">
            Notice how this dialog can be dismissed using the Close button, clicking the backdrop, or pressing the <kbd className="px-1.5 py-0.5 rounded bg-stone-100 border text-xs font-mono">Esc</kbd> key.
          </Alert>
        </div>
      </Modal>
    </Layout>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <MainAppContent />
    </ToastProvider>
  );
}
