import React from 'react';
import { Link } from 'react-router-dom';
import { 
  HeartHandshake, 
  Compass, 
  Sparkles, 
  ShieldCheck, 
  ArrowRight, 
  MessageSquareOff, 
  EyeOff, 
  Lock, 
  Users, 
  Smile, 
  Shield, 
  Heart 
} from 'lucide-react';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';

export default function AboutPage() {
  const commitments = [
    {
      num: '01',
      title: 'Comfort when you are hurting',
      desc: 'Gentle, realistic advice for dealing with rejection, family pressure, or feeling left out.',
      color: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    },
    {
      num: '02',
      title: 'Challenging hurtful stereotypes',
      desc: 'Showing why words and quick assumptions cause genuine pain between people.',
      color: 'bg-orange-50 text-orange-800 border-orange-200',
    },
    {
      num: '03',
      title: 'Seeing life through other eyes',
      desc: 'Helping us understand people whose background, beliefs, or struggles look different from our own.',
      color: 'bg-blue-50 text-blue-800 border-blue-200',
    },
    {
      num: '04',
      title: 'Safe ways to stand up for friends',
      desc: 'Practical, calm moves so you know how to defuse tension and check in on someone.',
      color: 'bg-purple-50 text-purple-800 border-purple-200',
    },
    {
      num: '05',
      title: 'Looking at our own habits',
      desc: 'Honest, quiet questions that help us notice how we treat the people around us.',
      color: 'bg-amber-50 text-amber-800 border-amber-200',
    },
    {
      num: '06',
      title: 'Breaking down social barriers',
      desc: 'Questioning the rumors and prejudices passed down through generations.',
      color: 'bg-rose-50 text-rose-800 border-rose-200',
    },
    {
      num: '07',
      title: 'Connecting to real help in Nigeria',
      desc: 'Free, verified crisis hotlines, counselors, and legal clinics you can reach right away.',
      color: 'bg-teal-50 text-teal-800 border-teal-200',
    },
    {
      num: '08',
      title: 'Keeping you completely safe and private',
      desc: 'No public profiles, no search logs, and no unwanted private messages from anyone.',
      color: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    },
  ];

  return (
    <div className="flex flex-col w-full py-10 px-4 max-w-6xl mx-auto">
      {/* 1. Header with Warm, Human Intro */}
      <section className="mb-16">
        <div className="rounded-3xl bg-gradient-to-r from-amber-100/60 via-orange-100/40 to-rose-100/50 p-8 sm:p-12 border border-orange-200/80 shadow-soft">
          <div className="max-w-3xl">
            <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-orange-200 text-orange-900 uppercase tracking-wider mb-4 inline-block">
              Why we are here
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-5 leading-tight">
              Why we built Beyond Labels
            </h1>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal mb-5">
              It is easy to put people into boxes based on where they come from, how they speak, or how they dress. But real people are complicated, and almost everyone is carrying a private battle you cannot see from the outside.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              Beyond Labels was created because too many people carry the quiet pain of feeling judged, excluded, or misunderstood. We wanted to build a calm, honest space where you do not have to perform, defend yourself, or pretend to be someone you are not.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Our Core Belief */}
      <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-emerald-600 via-teal-700 to-emerald-800 text-white shadow-colorful-green mb-16 text-center max-w-4xl mx-auto">
        <span className="text-xs font-bold text-emerald-200 uppercase tracking-widest block mb-2">
          Our Core Belief
        </span>
        <blockquote className="text-2xl sm:text-3xl font-extrabold leading-snug">
          "People change when they feel safe, not when they feel attacked."
        </blockquote>
        <p className="text-xs sm:text-sm text-emerald-100 mt-4 leading-relaxed max-w-2xl mx-auto font-normal">
          We do not believe in public shaming, calling people out for drama, or guilt trips. Real personal growth happens when we are given room to ask honest questions and treat each other with basic human decency.
        </p>
      </div>

      {/* 3. What Guides Our Work */}
      <section className="mb-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-orange-100 text-orange-800 uppercase tracking-wider">
            Our commitments
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 mt-2 mb-3">
            What guides everything we build
          </h2>
          <p className="text-sm text-slate-600">
            Eight simple promises that shape every article, guide, and tool on this platform:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {commitments.map((obj) => (
            <div
              key={obj.num}
              className={`p-6 rounded-2xl border shadow-soft flex flex-col justify-between ${obj.color}`}
            >
              <div>
                <span className="text-2xl font-extrabold opacity-50 block mb-2 font-mono">
                  {obj.num}
                </span>
                <h3 className="font-bold text-base text-slate-900 mb-2 leading-snug">
                  {obj.title}
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed font-normal">
                  {obj.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. There is room for you here */}
      <section className="mb-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800 uppercase tracking-wider">
            You belong here
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 mt-2 mb-3">
            Wherever you find yourself today, there is a place for you
          </h2>
          <p className="text-sm text-slate-600">
            No matter what season of life you are currently walking through:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="rounded-3xl bg-emerald-50/50 border-2 border-emerald-200 shadow-soft p-7 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-5">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <Badge variant="support" dot className="mb-3">When things hurt</Badge>
              <h3 className="text-xl font-bold text-slate-900 mb-3">If you are feeling left out or overwhelmed</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                If people are whispering about you, friends made plans without you, or you feel misunderstood by family, this is a quiet refuge with practical advice and real help.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-emerald-100">
              <Link to="/support">
                <Button variant="support" size="sm" className="w-full">
                  Visit Support Space
                </Button>
              </Link>
            </div>
          </div>

          {/* Card 2 */}
          <div className="rounded-3xl bg-blue-50/50 border-2 border-blue-200 shadow-soft p-7 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center mb-5">
                <Compass className="w-6 h-6" />
              </div>
              <Badge variant="allies" dot className="mb-3">Having someone's back</Badge>
              <h3 className="text-xl font-bold text-slate-900 mb-3">If you want to be a better friend</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                If you hate seeing people picked on, learn calm ways to step in, back up coworkers in meetings, and listen to loved ones without making them feel worse.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-blue-100">
              <Link to="/allies">
                <Button variant="allies" size="sm" className="w-full">
                  Visit Allies' Space
                </Button>
              </Link>
            </div>
          </div>

          {/* Card 3 */}
          <div className="rounded-3xl bg-purple-50/50 border-2 border-purple-200 shadow-soft p-7 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center mb-5">
                <Sparkles className="w-6 h-6" />
              </div>
              <Badge variant="learning" dot className="mb-3">Open mind</Badge>
              <h3 className="text-xl font-bold text-slate-900 mb-3">If you want to understand people better</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                If you are curious about where our prejudices come from and want to look at your own habits without feeling attacked, this space is for honest, private reflection.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-purple-100">
              <Link to="/learning">
                <Button variant="learning" size="sm" className="w-full">
                  Visit Learning Space
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Clear Safety Boundaries */}
      <section className="p-8 sm:p-12 rounded-3xl bg-slate-900 text-white shadow-elevated mb-16">
        <div className="max-w-3xl">
          <Badge variant="warning" className="mb-4">Why we are different</Badge>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-4">
            Why there are no private direct messages (DMs) here
          </h2>
          <p className="text-slate-300 text-sm leading-relaxed mb-6 font-normal">
            Most social platforms bring unwanted messages, cyberbullying, and pressure to reply. We decided early on that Beyond Labels should be a sanctuary, not another inbox.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-slate-800 border border-slate-700 flex items-start gap-3">
              <MessageSquareOff className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="block text-white font-semibold mb-1">No 1-on-1 private messaging:</strong>
                To protect everyone from unsolicited messages, harassment, or pressure, members cannot send private messages to one another.
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-800 border border-slate-700 flex items-start gap-3">
              <EyeOff className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="block text-white font-semibold mb-1">Your reading is strictly private:</strong>
                No one can look up your name or see which articles or spaces you visited. What you do here stays between you and your screen.
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
