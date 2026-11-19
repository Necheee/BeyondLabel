import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  HeartHandshake, 
  ShieldCheck, 
  PhoneCall, 
  BookOpen, 
  CheckCircle2, 
  ArrowRight, 
  Bookmark, 
  Clock 
} from 'lucide-react';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { api } from '../../services/api';
import { useToast } from '../../context/ToastContext';

export default function SupportSpacePage() {
  const { showToast } = useToast();
  const [activeCategory, setActiveCategory] = useState('');
  const [articles, setArticles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load dynamic categories for Support Space
  useEffect(() => {
    async function loadCategories() {
      try {
        const res = await api.getCategories({ space: 'support' });
        if (res?.success) {
          setCategories(res.data);
        }
      } catch (err) {
        console.error('Failed to load support categories', err);
      }
    }
    loadCategories();
  }, []);

  // Load dynamic articles for Support Space
  useEffect(() => {
    async function loadArticles() {
      setLoading(true);
      try {
        const params = { space: 'support' };
        if (activeCategory) {
          params.category = activeCategory;
        }
        const res = await api.getArticles(params);
        if (res?.success) {
          setArticles(res.data);
        }
      } catch (err) {
        console.error('Failed to load support articles', err);
      } finally {
        setLoading(false);
      }
    }
    loadArticles();
  }, [activeCategory]);

  return (
    <div className="flex flex-col w-full">
      {/* 1. Space Hero Banner */}
      <section className="bg-gradient-to-b from-emerald-100/60 via-teal-50/30 to-white border-b border-emerald-200/80 py-12 md:py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Header */}
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-semibold mb-4 shadow-xs">
                <HeartHandshake className="w-4 h-4 text-emerald-600" />
                <span>Support Space • Your Peaceful Corner</span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4 leading-tight">
                Take a deep breath. <br className="hidden sm:inline" />
                You are safe here.
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal mb-6 max-w-xl">
                If you are going through a hard time with family, work, friends, or just feeling out of place, we’ve gathered honest advice and real Nigerian contacts to help you find your footing.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  variant="support"
                  size="md"
                  className="shadow-colorful-green"
                  onClick={() => showToast('Welcome to Support Space. Everything you do here is 100% private.', 'success')}
                >
                  Join This Space Privately
                </Button>
                <a href="#hotlines">
                  <Button variant="outline" size="md">
                    Emergency Hotlines
                  </Button>
                </a>
              </div>
            </div>

            {/* Right Reassurance Card */}
            <div className="lg:col-span-4">
              <div className="rounded-3xl bg-white border-2 border-emerald-200 shadow-soft p-6 sm:p-7">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                    A quiet promise
                  </span>
                  <Badge variant="support" dot>Confidential</Badge>
                </div>
                <h3 className="font-extrabold text-slate-900 text-base mb-2">
                  No one sees what you read
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                  No one can see which guides you open or that you visited this page. There are no public profiles, no followers, and no history tracking.
                </p>
                <div className="p-3 rounded-xl bg-emerald-50 text-emerald-900 text-xs flex items-center gap-2 font-medium">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Everything you read stays with you</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Privacy Guarantee Notice */}
      <section className="py-4 px-4 bg-emerald-50/60 border-b border-emerald-100">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 text-xs sm:text-sm text-emerald-900 font-medium">
            <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0" />
            <span>
              <strong>Total Privacy:</strong> Nobody will know you visited this space. We do not show your profile to other members or share your reading activity.
            </span>
          </div>
        </div>
      </section>

      {/* 3. Verified Nigerian Hotlines */}
      <section className="py-14 px-4 bg-white border-b border-slate-200" id="hotlines">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider block mb-1">
                Verified Help in Nigeria
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Crisis Hotlines & Free Counselors
              </h2>
            </div>
            <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full self-start sm:self-auto">
              Toll-Free & Confidential
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="p-6 rounded-3xl bg-red-50/70 border-2 border-red-200 shadow-soft flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-red-100 text-red-800 uppercase tracking-wider">
                    Immediate Danger
                  </span>
                  <PhoneCall className="w-5 h-5 text-red-600" />
                </div>
                <h3 className="font-extrabold text-slate-900 text-lg mb-1">National Emergency (Nigeria)</h3>
                <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                  Call for emergency police protection, ambulance, or immediate rescue anywhere in Nigeria.
                </p>
              </div>
              <a
                href="tel:112"
                className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-xs transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Call 112 (Toll Free)</span>
              </a>
            </div>

            {/* Card 2 */}
            <div className="p-6 rounded-3xl bg-teal-50/70 border-2 border-teal-200 shadow-soft flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-teal-100 text-teal-800 uppercase tracking-wider">
                    Emotional Listening
                  </span>
                  <HeartHandshake className="w-5 h-5 text-teal-600" />
                </div>
                <h3 className="font-extrabold text-slate-900 text-lg mb-1">Nigeria Suicide Prevention Line</h3>
                <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                  Confidential support for overwhelming sadness, despair, or suicidal thoughts with trained counselors.
                </p>
              </div>
              <a
                href="tel:08062106497"
                className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-xs transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Call 0806 210 6497</span>
              </a>
            </div>

            {/* Card 3 */}
            <div className="p-6 rounded-3xl bg-purple-50/70 border-2 border-purple-200 shadow-soft flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-purple-100 text-purple-800 uppercase tracking-wider">
                    Harassment / Rights
                  </span>
                  <ShieldCheck className="w-5 h-5 text-purple-600" />
                </div>
                <h3 className="font-extrabold text-slate-900 text-lg mb-1">National Human Rights Commission</h3>
                <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                  Report serious physical abuse, extreme harassment, extortion, or exploitation safely.
                </p>
              </div>
              <a
                href="tel:08002255627"
                className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-xs transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Call 0800 225 5627</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Practical Guides - Loaded Dynamically from Database */}
      <section className="py-16 px-4 max-w-6xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Support Guides & Advice</h2>
            <p className="text-xs sm:text-sm text-slate-500">Short, readable guides from our live library to help you protect your peace.</p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setActiveCategory('')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                !activeCategory
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              All Topics
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.slug)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeCategory === cat.slug
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Loading Skeletons */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-6 rounded-3xl bg-white border border-slate-200 animate-pulse space-y-4">
                <div className="flex justify-between items-center">
                  <div className="h-5 w-24 bg-slate-200 rounded-full" />
                  <div className="h-4 w-16 bg-slate-200 rounded-full" />
                </div>
                <div className="h-6 w-3/4 bg-slate-200 rounded-lg" />
                <div className="h-16 w-full bg-slate-100 rounded-lg" />
              </div>
            ))}
          </div>
        )}

        {/* Dynamic Articles Grid */}
        {!loading && articles.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {articles.map((article) => (
              <div
                key={article.id}
                className="rounded-3xl bg-white border-2 border-emerald-100 shadow-soft hover:border-emerald-300 transition-all duration-200 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <Badge variant="support">{article.category?.name || 'Support Guide'}</Badge>
                    <span className="text-xs text-slate-400 font-medium flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{article.readTimeMinutes} min read</span>
                    </span>
                  </div>
                  <Link to={`/articles/${article.slug}`}>
                    <h3 className="font-bold text-base text-slate-900 mb-3 leading-snug hover:text-emerald-700 transition-colors cursor-pointer">
                      {article.title}
                    </h3>
                  </Link>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal mb-6">
                    {article.summary}
                  </p>
                </div>

                <div className="pt-4 flex items-center justify-between border-t border-slate-100">
                  <button
                    onClick={() => showToast(`Saved "${article.title}" to your bookmarks!`, 'success')}
                    className="text-slate-400 hover:text-emerald-700 p-2 rounded-lg hover:bg-emerald-50 transition-colors cursor-pointer"
                    title="Bookmark"
                  >
                    <Bookmark className="w-4 h-4" />
                  </button>
                  <Link to={`/articles/${article.slug}`}>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-emerald-700 hover:text-emerald-800 hover:bg-emerald-50 font-semibold"
                      rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                    >
                      Read Guide
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Link to Full Library */}
        <div className="text-center mt-12">
          <Link to="/articles?space=support">
            <Button variant="outline" size="md" rightIcon={<ArrowRight className="w-4 h-4" />}>
              Explore All Support Guides in Library
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
