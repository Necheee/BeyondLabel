import React, { useState } from 'react';
import { 
  HeartHandshake, 
  ShieldCheck, 
  PhoneCall, 
  BookOpen, 
  Lock, 
  CheckCircle2, 
  ArrowRight, 
  ExternalLink,
  ShieldAlert,
  Search,
  Bookmark,
  Share2
} from 'lucide-react';
import Button from '../../components/common/Button';
import Card, { CardHeader, CardBody, CardFooter } from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Alert from '../../components/common/Alert';
import { useToast } from '../../context/ToastContext';

export default function SupportSpacePage() {
  const { showToast } = useToast();
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Resources' },
    { id: 'coping', label: 'Coping with Rejection' },
    { id: 'boundaries', label: 'Boundaries & Self-Advocacy' },
    { id: 'crisis', label: 'Emergency & Crisis Lines' },
    { id: 'workplace', label: 'Workplace Bullying' },
  ];

  const sampleArticles = [
    {
      id: 1,
      title: 'Establishing Boundaries When Dealing with Persistent Social Bullying',
      category: 'boundaries',
      readTime: '6 min read',
      summary: 'Practical frameworks for setting clear emotional and verbal boundaries without escalating conflict or self-blaming.',
      badge: 'Practical Guide',
    },
    {
      id: 2,
      title: 'Navigating Sudden Social Rejection: Emotional First-Aid and Grounding',
      category: 'coping',
      readTime: '5 min read',
      summary: 'Evidence-based cognitive grounding techniques to steady yourself when faced with ostracization or sudden social exclusion.',
      badge: 'Coping Protocol',
    },
    {
      id: 3,
      title: 'Recognizing Workplace Mobbing and Protecting Your Rights and Dignity',
      category: 'workplace',
      readTime: '8 min read',
      summary: 'How to distinguish between standard work disputes and systemic scapegoating, with documentation strategies.',
      badge: 'Workplace Defense',
    },
  ];

  const filteredArticles = activeCategory === 'all' 
    ? sampleArticles 
    : sampleArticles.filter(a => a.category === activeCategory);

  return (
    <div className="flex flex-col w-full">
      {/* 1. Space Hero Banner */}
      <section className="bg-gradient-to-b from-support-light via-emerald-50/40 to-stone-50 border-b border-support-border/60 py-12 md:py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-support-border text-support-dark text-xs font-semibold mb-4 shadow-xs">
                <HeartHandshake className="w-4 h-4 text-support" />
                <span>Support Space • Emotional Sanctuary</span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-900 tracking-tight mb-4">
                You are not alone. <br className="hidden sm:inline" />
                This is your safe, private ground.
              </h1>
              <p className="text-base sm:text-lg text-stone-600 leading-relaxed font-normal">
                A compassionate space offering practical coping strategies, boundary-setting guides, and direct pathways to validated Nigerian support resources.
              </p>
            </div>

            {/* Space Membership Action Widget */}
            <div className="p-6 rounded-2xl bg-white border border-support-border shadow-soft md:w-80 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-stone-400 uppercase tracking-wider">Space Status</span>
                  <Badge variant="support" dot>Private Member Space</Badge>
                </div>
                <h3 className="font-bold text-stone-900 text-sm mb-1">Confidential Sanctuary</h3>
                <p className="text-xs text-stone-500 mb-4 leading-relaxed">
                  Join to save articles, track progress, and access customized coping plans. Your membership is completely confidential.
                </p>
              </div>
              <Button
                variant="support"
                size="md"
                className="w-full"
                onClick={() => showToast('Membership in Support Space is active and private.', 'success')}
              >
                Join Support Space (Free)
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Privacy & Dignity Guarantee Notice */}
      <section className="py-6 px-4 bg-white border-b border-stone-200">
        <div className="max-w-6xl mx-auto">
          <div className="p-4 rounded-xl bg-emerald-50/70 border border-support-border flex items-start gap-3 text-xs sm:text-sm text-support-dark">
            <ShieldCheck className="w-5 h-5 text-support flex-shrink-0 mt-0.5" />
            <div>
              <strong className="font-semibold text-support-dark">Strict Privacy by Default:</strong> Your presence in the Support Space will never be disclosed to other members or displayed in public rosters. You are never required to justify your presence or disclose personal circumstances.
            </div>
          </div>
        </div>
      </section>

      {/* 3. Emergency Crisis Direct Callout */}
      <section className="py-12 px-4 bg-stone-50 border-b border-stone-200" id="directory">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-stone-900">Immediate Support Directory (Nigeria)</h2>
              <p className="text-xs sm:text-sm text-stone-500">Verified emergency crisis lines and support services available right now.</p>
            </div>
            <a
              href="tel:112"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-xs transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Call 112 (Emergency)</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-xs hover:border-support transition-colors">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-red-600 uppercase tracking-wider">Emergency 24/7</span>
                <Badge variant="danger">National</Badge>
              </div>
              <h3 className="font-bold text-stone-900 text-base mb-1">National Emergency Helpline</h3>
              <p className="text-xs text-stone-500 mb-3">Police, ambulance, and rapid crisis intervention across Nigeria.</p>
              <a
                href="tel:112"
                className="inline-flex items-center gap-2 text-sm font-bold text-red-600 hover:underline"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Call 112</span>
              </a>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-xs hover:border-support transition-colors">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-support uppercase tracking-wider">Mental Health</span>
                <Badge variant="support">Confidential</Badge>
              </div>
              <h3 className="font-bold text-stone-900 text-base mb-1">Nigeria Suicide Prevention Line</h3>
              <p className="text-xs text-stone-500 mb-3">Trained empathetic listeners for emotional crisis and suicidal ideation.</p>
              <a
                href="tel:08062106493"
                className="inline-flex items-center gap-2 text-sm font-bold text-support hover:underline"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>0806 210 6493</span>
              </a>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-xs hover:border-support transition-colors">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-allies uppercase tracking-wider">GBV / Abuse</span>
                <Badge variant="allies">Toll-Free</Badge>
              </div>
              <h3 className="font-bold text-stone-900 text-base mb-1">Lagos State DSVA Hotline</h3>
              <p className="text-xs text-stone-500 mb-3">Free counseling, rescue, and legal aid for domestic and sexual violence.</p>
              <a
                href="tel:08000333333"
                className="inline-flex items-center gap-2 text-sm font-bold text-allies hover:underline"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>08000 333 333</span>
              </a>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-xs hover:border-support transition-colors">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-learning uppercase tracking-wider">Human Rights</span>
                <Badge variant="learning">Federal</Badge>
              </div>
              <h3 className="font-bold text-stone-900 text-base mb-1">NAPTIP Anti-Trafficking Line</h3>
              <p className="text-xs text-stone-500 mb-3">Reporting abuse, exploitation, and illegal trafficking violations.</p>
              <a
                href="tel:08002255627"
                className="inline-flex items-center gap-2 text-sm font-bold text-learning hover:underline"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>0800 225 5627</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Curated Articles & Guides */}
      <section className="py-16 px-4 max-w-6xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-stone-900">Support Articles & Guides</h2>
            <p className="text-xs sm:text-sm text-stone-500">Non-judgmental, practical guidance for difficult situations.</p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-support text-white shadow-xs'
                    : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Article Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredArticles.map((article) => (
            <Card key={article.id} hoverable spaceAccent="support" className="flex flex-col justify-between">
              <CardBody className="p-6 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant="support">{article.badge}</Badge>
                    <span className="text-xs text-stone-400 font-medium">{article.readTime}</span>
                  </div>
                  <h3 className="font-bold text-base text-stone-900 mb-2 leading-snug hover:text-support transition-colors cursor-pointer">
                    {article.title}
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed font-normal mb-4">
                    {article.summary}
                  </p>
                </div>
                <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                  <button
                    onClick={() => showToast('Article saved to your bookmarks!', 'success')}
                    className="text-stone-400 hover:text-support p-1.5 rounded-lg hover:bg-stone-50 transition-colors cursor-pointer"
                    title="Bookmark"
                  >
                    <Bookmark className="w-4 h-4" />
                  </button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-support hover:text-support-dark hover:bg-support-light"
                    rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                    onClick={() => showToast(`Opening article: ${article.title}`, 'info')}
                  >
                    Read Guide
                  </Button>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
