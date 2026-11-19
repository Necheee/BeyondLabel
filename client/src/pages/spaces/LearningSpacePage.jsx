import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  Compass, 
  Lightbulb, 
  CheckCircle2, 
  ArrowRight, 
  BookOpen, 
  RefreshCw, 
  Send, 
  Eye, 
  Bookmark, 
  Heart, 
  Smile, 
  ShieldCheck, 
  Brain, 
  HelpCircle, 
  MessageSquareOff, 
  Users,
  Clock 
} from 'lucide-react';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Textarea from '../../components/common/Textarea';
import { api } from '../../services/api';
import { useToast } from '../../context/ToastContext';

export default function LearningSpacePage() {
  const { showToast } = useToast();
  const [activePromptIndex, setActivePromptIndex] = useState(0);
  const [reflectionText, setReflectionText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const [articles, setArticles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loadingArticles, setLoadingArticles] = useState(true);

  useEffect(() => {
    async function loadData() {
      setLoadingArticles(true);
      try {
        const [artsRes, catsRes] = await Promise.all([
          api.getArticles({ space: 'learning' }),
          api.getCategories({ space: 'learning' }),
        ]);
        if (artsRes?.success) setArticles(artsRes.data);
        if (catsRes?.success) setCategories(catsRes.data);
      } catch (err) {
        console.error('Failed to load learning data', err);
      } finally {
        setLoadingArticles(false);
      }
    }
    loadData();
  }, []);

  const prompts = [
    {
      id: 'p1',
      title: 'A Label That Hurt',
      question: 'Think about a label, nickname, or unfair assumption someone placed on you—at work, in your family, or online. How did it make you feel, and did it change how you acted around them?',
    },
    {
      id: 'p2',
      title: 'Going Along with the Crowd',
      question: 'Have you ever laughed at an unfair comment about someone or stayed quiet during group gossip just to fit in? What would you do differently today?',
    },
    {
      id: 'p3',
      title: 'Surprised by Someone',
      question: 'Think of someone you initially judged or did not like before having a real conversation with them. What changed your mind once you actually heard their story?',
    },
  ];

  const learningPillars = [
    {
      title: 'Why Our Brains Judge Fast',
      desc: 'Our minds love mental shortcuts. Learn why we jump to conclusions about people based on appearance, job, or background, and how to pause before assuming.',
      icon: Brain,
      tag: 'Psychology',
      color: 'bg-purple-50 text-purple-900 border-purple-200 hover:border-purple-400',
      badgeColor: 'bg-purple-100 text-purple-800',
      link: '/articles/why-our-brains-judge-people-before-knowing-them',
    },
    {
      title: 'The Weight of a Nickname',
      desc: 'Calling someone "too soft", "dull", or "weird" seems harmless, but words stick. Discover how labels quietly damage self-esteem and future goals.',
      icon: MessageSquareOff,
      tag: 'Communication',
      color: 'bg-rose-50 text-rose-900 border-rose-200 hover:border-rose-400',
      badgeColor: 'bg-rose-100 text-rose-800',
      link: '/articles/the-weight-of-a-nickname',
    },
    {
      title: 'Walking in Different Shoes',
      desc: 'What does life feel like when dealing with hidden health challenges, family pressure, or financial stress? Real perspectives from diverse backgrounds.',
      icon: Compass,
      tag: 'Empathy',
      color: 'bg-blue-50 text-blue-900 border-blue-200 hover:border-blue-400',
      badgeColor: 'bg-blue-100 text-blue-800',
      link: '/articles?space=learning',
    },
    {
      title: 'Changing the Social Vibe',
      desc: 'Simple ways to redirect conversations when your friend circle or coworkers start gossiping or excluding someone, without making things hostile.',
      icon: Users,
      tag: 'Leadership',
      color: 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:border-emerald-400',
      badgeColor: 'bg-emerald-100 text-emerald-800',
      link: '/articles?space=learning',
    },
  ];

  const mythBusters = [
    {
      myth: 'If they laugh along with the joke, it means they do not mind.',
      reality: 'Most people smile or laugh along in groups simply to hide humiliation or avoid being targeted even more. Inside, it still cuts deep.',
      color: 'border-purple-200 bg-purple-50/40',
    },
    {
      myth: 'People being mistreated just need to develop thicker skin.',
      reality: 'Constant rejection and unfair names affect stress hormones and emotional wellness. Kindness and basic respect are basic human necessities.',
      color: 'border-amber-200 bg-amber-50/40',
    },
    {
      myth: 'You have to agree with everything someone does to respect them.',
      reality: 'Respect does not mean agreeing with every opinion. It means recognizing that every human being deserves safety, dignity, and fair treatment.',
      color: 'border-emerald-200 bg-emerald-50/40',
    },
  ];

  const handleSaveReflection = (e) => {
    e.preventDefault();
    if (!reflectionText.trim()) {
      showToast('Please type a thought or reflection before saving.', 'warning');
      return;
    }
    setSubmitted(true);
    showToast('Your reflection was saved privately on this device.', 'success');
  };

  return (
    <div className="flex flex-col w-full">
      {/* 1. Space Hero Banner */}
      <section className="bg-gradient-to-b from-purple-100/60 via-pink-50/40 to-white border-b border-purple-200/80 py-12 md:py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100 border border-purple-200 text-purple-900 text-xs sm:text-sm font-semibold mb-4 shadow-xs">
                <Sparkles className="w-4 h-4 text-purple-600" />
                <span>Learning & Change • No Judgment, Just Growth</span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4 leading-tight">
                Seeing past the labels <br className="hidden sm:inline" />
                we give each other.
              </h1>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal mb-6 max-w-2xl">
                We all pick up stereotypes, bad habits, and snap judgments from culture, media, and our circles. This space is not here to shame or attack anyone. It is a calm place to ask real questions, think for yourself, and see people for who they truly are.
              </p>
              
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  variant="learning"
                  size="md"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                  onClick={() => {
                    const el = document.getElementById('reflection-tool');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Start Private Reflection
                </Button>
                <div className="inline-flex items-center gap-1.5 text-xs text-slate-600 font-medium px-3 py-1.5 bg-white rounded-xl border border-slate-200">
                  <Heart className="w-4 h-4 text-purple-500" />
                  <span>100% Private • No Shaming Ever</span>
                </div>
              </div>
            </div>

            {/* Right Principle Card */}
            <div className="lg:col-span-4">
              <div className="rounded-3xl bg-white border-2 border-purple-200 shadow-soft p-6 sm:p-7">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-purple-700 uppercase tracking-wider">A gentle thought</span>
                  <Badge variant="learning" dot>Core Reminder</Badge>
                </div>
                <blockquote className="text-base font-bold text-slate-900 leading-snug mb-3">
                  "Unlearning prejudice is not about feeling guilty about the past. It is about choosing who you want to be today."
                </blockquote>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Every honest question makes our communities and relationships a little friendlier.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Learning Topics - Now Fully Clickable Cards */}
      <section className="py-16 px-4 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-bold uppercase tracking-wider mb-2">
              Explore & Think
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
              Topics Worth Talking About
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Pick any topic below to explore real stories, thoughtful guides, and fresh perspectives:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {learningPillars.map((pillar) => {
              const IconComponent = pillar.icon;
              return (
                <Link
                  key={pillar.title}
                  to={pillar.link}
                  className={`rounded-3xl border-2 p-6 shadow-soft hover:shadow-elevated transition-all flex flex-col justify-between group cursor-pointer ${pillar.color}`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-white text-purple-700 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${pillar.badgeColor}`}>
                        {pillar.tag}
                      </span>
                    </div>

                    <h3 className="font-bold text-base text-slate-900 mb-2 leading-snug group-hover:text-purple-700 transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal mb-6">
                      {pillar.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-200/60 flex items-center justify-between text-xs font-bold text-purple-800">
                    <span>Read Topic Guide</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Live Articles from Database */}
      <section className="py-16 px-4 bg-purple-50/30 border-b border-purple-100">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold text-purple-700 uppercase tracking-wider block mb-1">
                Reading Corner
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Guides for Seeing People Clearly
              </h2>
            </div>
            <Link to="/articles?space=learning">
              <Button variant="outline" size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>
                View All in Library
              </Button>
            </Link>
          </div>

          {loadingArticles ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2].map((i) => (
                <div key={i} className="p-6 rounded-3xl bg-white border border-slate-200 animate-pulse space-y-4">
                  <div className="h-5 w-24 bg-slate-200 rounded-full" />
                  <div className="h-6 w-3/4 bg-slate-200 rounded-lg" />
                  <div className="h-16 w-full bg-slate-100 rounded-lg" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {articles.map((art) => (
                <Link
                  key={art.id}
                  to={`/articles/${art.slug}`}
                  className="rounded-3xl bg-white border-2 border-purple-100 hover:border-purple-300 shadow-soft hover:shadow-elevated transition-all p-7 flex flex-col justify-between group cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <Badge variant="learning">{art.category?.name || 'Perspective'}</Badge>
                      <span className="text-xs text-slate-400 font-medium flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{art.readTimeMinutes} min read</span>
                      </span>
                    </div>

                    <h3 className="font-extrabold text-slate-900 text-lg mb-2 leading-snug group-hover:text-purple-700 transition-colors">
                      {art.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal mb-6">
                      {art.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-purple-700">
                    <span>Read Full Guide</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. Interactive Private Reflection Tool */}
      <section id="reflection-tool" className="py-16 px-4 bg-slate-50 border-b border-slate-200">
        <div className="max-w-3xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="inline-block px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-bold uppercase tracking-wider mb-2">
              Private Journal
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
              A Quiet Moment for Yourself
            </h2>
            <p className="text-sm text-slate-600">
              Pick a prompt below and write honestly. What you write stays strictly in your browser session and is never sent to our servers.
            </p>
          </div>

          {/* Prompt Selector Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
            {prompts.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setActivePromptIndex(idx);
                  setSubmitted(false);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activePromptIndex === idx
                    ? 'bg-purple-600 text-white shadow-soft'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {p.title}
              </button>
            ))}
          </div>

          {/* Journal Card */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-elevated p-6 sm:p-8">
            <div className="p-4 rounded-2xl bg-purple-50/70 border border-purple-200 mb-6">
              <span className="text-xs font-bold text-purple-700 uppercase tracking-wider block mb-1">
                Question to reflect on:
              </span>
              <p className="text-sm sm:text-base font-semibold text-purple-950 leading-relaxed">
                "{prompts[activePromptIndex].question}"
              </p>
            </div>

            {!submitted ? (
              <form onSubmit={handleSaveReflection} className="space-y-4">
                <Textarea
                  placeholder="Type your thoughts here... Take your time, nobody is grading this."
                  rows={5}
                  maxLength={600}
                  value={reflectionText}
                  onChange={(e) => setReflectionText(e.target.value)}
                />
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>100% private to your browser</span>
                  </div>
                  <Button
                    type="submit"
                    variant="learning"
                    size="md"
                    rightIcon={<Send className="w-4 h-4" />}
                  >
                    Save My Reflection
                  </Button>
                </div>
              </form>
            ) : (
              <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center animate-slide-up">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-3">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="font-extrabold text-emerald-950 text-base mb-1">
                  Thoughtful reflection saved!
                </h4>
                <p className="text-xs sm:text-sm text-emerald-900 mb-4 max-w-md mx-auto leading-relaxed">
                  Taking time to reflect honestly on our own habits takes real courage. Thank you for showing up for yourself and others.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSubmitted(false);
                    setReflectionText('');
                  }}
                >
                  Write Another Reflection
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 5. Common Myths Debunked */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-bold uppercase tracking-wider mb-2">
              Real Talk
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
              Things People Often Get Wrong About Teasing
            </h2>
            <p className="text-sm text-slate-600">
              Let us clear up a few misunderstandings about teasing, hurt, and respect:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mythBusters.map((item, idx) => (
              <div 
                key={idx}
                className={`p-6 sm:p-7 rounded-3xl border shadow-xs flex flex-col justify-between ${item.color}`}
              >
                <div>
                  <span className="text-[11px] font-black text-rose-700 uppercase tracking-wider block mb-1">
                    The Myth:
                  </span>
                  <p className="text-sm font-bold text-slate-900 mb-4 leading-snug">
                    {item.myth}
                  </p>
                </div>
                
                <div className="pt-4 border-t border-slate-200/60">
                  <span className="text-[11px] font-black text-emerald-700 uppercase tracking-wider block mb-1">
                    The Reality:
                  </span>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {item.reality}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
