import React from 'react';
import { Link } from 'react-router-dom';
import { 
  HeartHandshake, 
  Compass, 
  Sparkles, 
  ShieldCheck, 
  ArrowRight, 
  PhoneCall, 
  BookOpen, 
  CheckCircle2, 
  Users, 
  Lock, 
  EyeOff, 
  Smile, 
  Shield, 
  Clock 
} from 'lucide-react';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';

export default function HomePage() {
  return (
    <div className="flex flex-col w-full">
      {/* 1. Hero Section - Warm, Grounded, Reassuring */}
      <section className="relative overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24 px-4 bg-gradient-to-b from-amber-50/70 via-orange-50/30 to-white border-b border-orange-100">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100/90 border border-orange-200 text-orange-900 text-xs sm:text-sm font-semibold mb-5 shadow-xs">
                <Sparkles className="w-4 h-4 text-orange-600" />
                <span>Take a breath. You are welcome here.</span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6 leading-[1.15]">
                People are quick to judge.{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-amber-600 to-rose-600">
                  You do not have to carry their words.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0 font-normal">
                Whether you are feeling left out of your friend group, dealing with family pressure, or trying to be a better friend to someone who is hurting — there is room for you here. Read quietly, take what helps, and leave the rest.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                <Link to="/support" className="w-full sm:w-auto">
                  <Button
                    variant="support"
                    size="lg"
                    className="w-full shadow-colorful-green"
                    rightIcon={<ArrowRight className="w-4 h-4" />}
                  >
                    I Need a Listening Ear
                  </Button>
                </Link>
                <Link to="/allies" className="w-full sm:w-auto">
                  <Button
                    variant="allies"
                    size="lg"
                    className="w-full shadow-colorful-blue"
                    leftIcon={<Compass className="w-4 h-4" />}
                  >
                    I Want to Help Someone
                  </Button>
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs font-medium text-slate-600">
                <div className="flex items-center gap-1.5 bg-white border border-slate-200 px-3 py-1.5 rounded-full shadow-xs">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Free to use, always</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white border border-slate-200 px-3 py-1.5 rounded-full shadow-xs">
                  <EyeOff className="w-4 h-4 text-blue-600" />
                  <span>No public profile or followers</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white border border-slate-200 px-3 py-1.5 rounded-full shadow-xs">
                  <Smile className="w-4 h-4 text-amber-600" />
                  <span>No lectures or guilt</span>
                </div>
              </div>
            </div>

            {/* Right Hero - A Single, Authentic, Relatable Visual */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="relative rounded-3xl overflow-hidden shadow-elevated border-4 border-white bg-slate-100">
                  <img
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80"
                    alt="Young people studying and having a supportive conversation"
                    className="w-full h-80 sm:h-96 object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-900/20 to-transparent flex items-end p-6">
                    <p className="text-white text-sm sm:text-base font-semibold leading-snug">
                      "Everyone deserves a place where they do not have to defend their right to belong."
                    </p>
                  </div>
                </div>

                {/* Floating Safe Space Badge */}
                <div className="absolute -bottom-4 -left-3 bg-white p-3.5 rounded-2xl shadow-elevated border border-slate-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0">
                    <HeartHandshake className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">Quiet & Private</div>
                    <div className="text-[11px] text-slate-500">What you read is strictly your business</div>
                  </div>
                </div>

                {/* Floating Emergency Badge */}
                <div className="absolute -top-3 -right-2 bg-white px-3 py-2 rounded-2xl shadow-elevated border border-slate-100 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-xs font-bold text-slate-800">Helpline: 112 (NG)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. The Three Spaces - Re-worded to Sound Personal and Human */}
      <section className="py-16 md:py-20 px-4 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-orange-100 text-orange-800 uppercase tracking-wider">
              Where to start
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 mb-4 tracking-tight">
              Three quiet corners, depending on what you need today
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Different days bring different feelings. Pick whichever space matches what you are going through:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Space 1: Support Space */}
            <div className="rounded-3xl bg-emerald-50/40 border-2 border-emerald-200 hover:border-emerald-400 shadow-soft transition-all duration-200 p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                    <HeartHandshake className="w-6 h-6" />
                  </div>
                  <Badge variant="support" dot>100% Private</Badge>
                </div>

                <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider block mb-1">
                  When things feel heavy
                </span>
                <h3 className="text-2xl font-extrabold text-slate-900 mb-3">
                  Support Space
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  For when you are feeling hurt, left out of plans, or judged by family or coworkers. A calm, private place to read advice and find genuine help.
                </p>

                <div className="space-y-2.5 text-xs text-slate-700 mb-8 bg-white/80 p-4 rounded-2xl border border-emerald-100">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    <span>Handling rumors and social exclusion</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    <span>How to set boundaries with family and friends</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    <span>Verified, free Nigerian emergency hotlines</span>
                  </div>
                </div>
              </div>

              <Link to="/support">
                <Button variant="support" size="md" className="w-full" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Go to Support Space
                </Button>
              </Link>
            </div>

            {/* Space 2: Allies Space */}
            <div className="rounded-3xl bg-blue-50/40 border-2 border-blue-200 hover:border-blue-400 shadow-soft transition-all duration-200 p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center">
                    <Compass className="w-6 h-6" />
                  </div>
                  <Badge variant="allies" dot>Having Their Back</Badge>
                </div>

                <span className="text-xs font-bold text-blue-700 uppercase tracking-wider block mb-1">
                  When you want to help
                </span>
                <h3 className="text-2xl font-extrabold text-slate-900 mb-3">
                  Allies' Space
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  You do not need to start a fight to stand up for someone. Learn calm, realistic ways to back people up in meetings, group chats, or public settings.
                </p>

                <div className="space-y-2.5 text-xs text-slate-700 mb-8 bg-white/80 p-4 rounded-2xl border border-blue-100">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0" />
                    <span>Safe ways to step in without physical danger</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0" />
                    <span>Words that comfort vs. things that accidentally hurt</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0" />
                    <span>What would you do? Practice everyday dilemmas</span>
                  </div>
                </div>
              </div>

              <Link to="/allies">
                <Button variant="allies" size="md" className="w-full" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Go to Allies' Space
                </Button>
              </Link>
            </div>

            {/* Space 3: Learning & Change */}
            <div className="rounded-3xl bg-purple-50/40 border-2 border-purple-200 hover:border-purple-400 shadow-soft transition-all duration-200 p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <Badge variant="learning" dot>Honest Thoughts</Badge>
                </div>

                <span className="text-xs font-bold text-purple-700 uppercase tracking-wider block mb-1">
                  When you want to understand
                </span>
                <h3 className="text-2xl font-extrabold text-slate-900 mb-3">
                  Learning & Change
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  We all have quick judgments and blind spots we picked up over time. This is not a classroom to scold you — it is an open place to see people more clearly.
                </p>

                <div className="space-y-2.5 text-xs text-slate-700 mb-8 bg-white/80 p-4 rounded-2xl border border-purple-100">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-purple-600 flex-shrink-0" />
                    <span>Why our brains jump to quick stereotypes</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-purple-600 flex-shrink-0" />
                    <span>How casual nicknames stick to people for years</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-purple-600 flex-shrink-0" />
                    <span>A private place to write your own honest thoughts</span>
                  </div>
                </div>
              </div>

              <Link to="/learning">
                <Button variant="learning" size="md" className="w-full" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Go to Learning Space
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. How We Treat You Here - Warm, Human Promises */}
      <section className="py-16 md:py-20 px-4 bg-gradient-to-b from-orange-50/20 to-amber-50/20 border-b border-orange-100">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 uppercase tracking-wider">
                How we do things here
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 mb-5 tracking-tight">
                We are here to talk with you, not talk down to you.
              </h2>
              <p className="text-base text-slate-600 leading-relaxed mb-6">
                Most websites talk about kindness like a school exam with pass or fail grades. We know real life is more complicated than that. Here is what you can always count on from us:
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-amber-200/80 shadow-xs">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Smile className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-base">No scorecards or judgment</h4>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                      In our scenario exercises, we walk through real situations so you can see what actually helps someone in the moment and what might accidentally backfire.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-emerald-200/80 shadow-xs">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Shield className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-base">Nobody knows what you read</h4>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                      You never have to worry about friends or family seeing what you look up here. There are no public profiles, no follower counts, and no public activity logs.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-blue-200/80 shadow-xs">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-base">Real help in Nigeria</h4>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                      We do not give you random overseas phone numbers that do not work. We connect you with real Nigerian counselors, emergency services, and free legal aid.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Card - Everyday Dilemma Teaser */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white border-2 border-slate-200 shadow-elevated p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-bold text-orange-600 mb-2">
                  <Sparkles className="w-4 h-4" />
                  <span>Everyday dilemma</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3 leading-snug">
                  "Someone sent an unkind joke about a friend into the group chat. Everyone is replying with laughing emojis. What would you do?"
                </h3>
                <p className="text-xs text-slate-600 mb-6 leading-relaxed">
                  Do you ignore it, attack the sender, or find a calm way to defuse the room? In Allies' Space, you can explore realistic ways to handle moments like this.
                </p>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 mb-6 space-y-2 text-xs text-slate-700">
                  <div className="flex items-center gap-2 text-slate-800 font-semibold">
                    <CheckCircle2 className="w-4 h-4 text-blue-600" />
                    <span>Try: Defuse the group, check in privately</span>
                  </div>
                  <p className="text-[11px] text-slate-500 pl-6">
                    Changes the subject publicly so the teasing stops, then gives your friend genuine comfort in private.
                  </p>
                </div>

                <Link to="/allies">
                  <Button variant="allies" size="md" className="w-full" rightIcon={<ArrowRight className="w-4 h-4" />}>
                    Try the Full Dilemma
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Support Directory Spotlight */}
      <section className="py-16 md:py-20 px-4 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto">
          <div className="rounded-3xl bg-gradient-to-r from-emerald-800 via-teal-800 to-emerald-900 text-white p-8 sm:p-12 shadow-elevated relative overflow-hidden">
            <div className="max-w-2xl relative z-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/20 text-emerald-200 mb-4 backdrop-blur-xs">
                <PhoneCall className="w-3.5 h-3.5" />
                <span>You are not alone</span>
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4 leading-tight">
                If things feel too heavy right now, please reach out.
              </h2>
              <p className="text-emerald-100 text-sm sm:text-base leading-relaxed mb-8">
                There are kind, trained people ready to listen confidentially and help you through moments of despair or danger. It is completely free to call.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="tel:112"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-red-500 hover:bg-red-600 text-white font-bold text-sm shadow-md transition-all active:scale-95"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Call 112 (Emergency Line)</span>
                </a>
                <Link to="/support#hotlines">
                  <Button
                    variant="outline"
                    size="md"
                    className="text-white border-white/40 hover:bg-white/10 hover:text-white"
                  >
                    See All Free Hotlines
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Gentle Bottom Invitation */}
      <section className="py-16 px-4 text-center max-w-3xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
          Take your time and look around.
        </h2>
        <p className="text-sm sm:text-base text-slate-600 mb-8 max-w-xl mx-auto leading-relaxed">
          You do not need to sign up for an account just to read our guides or find phone numbers. Browse quietly at your own pace.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link to="/support">
            <Button variant="support" size="md">Support Space</Button>
          </Link>
          <Link to="/allies">
            <Button variant="allies" size="md">Allies' Space</Button>
          </Link>
          <Link to="/learning">
            <Button variant="learning" size="md">Learning Space</Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
