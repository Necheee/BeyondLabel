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
  ShieldAlert, 
  Lightbulb, 
  Users, 
  Lock, 
  EyeOff, 
  MessageSquareOff 
} from 'lucide-react';
import Button from '../../components/common/Button';
import Card, { CardBody } from '../../components/common/Card';
import Badge from '../../components/common/Badge';

export default function HomePage() {
  return (
    <div className="flex flex-col w-full">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28 px-4 bg-gradient-to-b from-stone-100/60 via-white to-stone-50 border-b border-stone-200/60">
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200 text-brand-900 text-xs sm:text-sm font-semibold mb-6 animate-fade-in shadow-xs">
            <Sparkles className="w-4 h-4 text-brand-600" />
            <span>Inclusive education, emotional sanctuary & constructive allyship</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-stone-950 mb-6 leading-[1.15]">
            Moving beyond labels, <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-700 via-brand-600 to-amber-700">
              stereotypes, and exclusion.
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-stone-600 leading-relaxed max-w-2xl mx-auto mb-10 font-normal">
            Beyond Labels is an educational and support platform designed to address bullying, social rejection, and bias. We educate without shaming, support without pressuring, and empower positive change.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 max-w-md mx-auto">
            <Link to="/support" className="w-full sm:w-auto">
              <Button
                variant="primary"
                size="lg"
                className="w-full shadow-md"
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Seeking Support?
              </Button>
            </Link>
            <Link to="/allies" className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="lg"
                className="w-full"
                leftIcon={<Compass className="w-4 h-4" />}
              >
                Learn to Be an Ally
              </Button>
            </Link>
          </div>

          {/* Quick Metrics & Badges */}
          <div className="mt-12 pt-8 border-t border-stone-200/80 max-w-3xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
            <div className="p-3 rounded-xl bg-white/70 border border-stone-200/60 shadow-xs">
              <div className="text-xs font-bold text-stone-400 uppercase tracking-wider">3 Core Spaces</div>
              <div className="text-sm font-bold text-stone-800 mt-0.5">Support, Allies, Change</div>
            </div>
            <div className="p-3 rounded-xl bg-white/70 border border-stone-200/60 shadow-xs">
              <div className="text-xs font-bold text-stone-400 uppercase tracking-wider">Target Audience</div>
              <div className="text-sm font-bold text-stone-800 mt-0.5">Adults Aged 18+</div>
            </div>
            <div className="p-3 rounded-xl bg-white/70 border border-stone-200/60 shadow-xs">
              <div className="text-xs font-bold text-stone-400 uppercase tracking-wider">Support Focus</div>
              <div className="text-sm font-bold text-stone-800 mt-0.5">Verified Nigeria Directory</div>
            </div>
            <div className="p-3 rounded-xl bg-white/70 border border-stone-200/60 shadow-xs">
              <div className="text-xs font-bold text-stone-400 uppercase tracking-wider">Privacy Model</div>
              <div className="text-sm font-bold text-stone-800 mt-0.5">Confidential by Default</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. The Three Core Spaces Section */}
      <section className="py-20 px-4 bg-white border-b border-stone-200/80">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <Badge variant="brand" size="md">Architecture & Purpose</Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 mt-3 mb-4 tracking-tight">
              Three Dedicated Spaces. Built for Human Dignity.
            </h2>
            <p className="text-base text-stone-600 leading-relaxed">
              Beyond Labels brings three distinct functional spaces under one unified brand. Each space has its own pedagogical identity and atmosphere.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Support Space */}
            <Card spaceAccent="support" hoverable className="flex flex-col h-full justify-between">
              <CardBody className="p-6 sm:p-8 flex flex-col justify-between h-full">
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-support-light text-support flex items-center justify-center mb-6 shadow-xs">
                    <HeartHandshake className="w-7 h-7" />
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    <h3 className="text-2xl font-bold text-stone-900">Support Space</h3>
                    <Badge variant="support" dot>Private</Badge>
                  </div>
                  <p className="text-sm text-stone-600 leading-relaxed mb-6 font-normal">
                    A safe, compassionate sanctuary for individuals navigating bullying, rejection, systemic discrimination, or social isolation.
                  </p>
                  <ul className="space-y-2.5 text-xs text-stone-600 mb-6">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-support flex-shrink-0" />
                      <span>Practical boundary & self-advocacy guides</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-support flex-shrink-0" />
                      <span>Curated directory of verified Nigerian resources</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-support flex-shrink-0" />
                      <span>Zero disclosure pressure or public profiles</span>
                    </li>
                  </ul>
                </div>
                <div className="pt-6 border-t border-stone-100 flex items-center justify-between">
                  <div className="text-xs font-semibold text-support-dark flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Strictly Private</span>
                  </div>
                  <Link to="/support">
                    <Button variant="support" size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                      Explore Space
                    </Button>
                  </Link>
                </div>
              </CardBody>
            </Card>

            {/* Allies' Space */}
            <Card spaceAccent="allies" hoverable className="flex flex-col h-full justify-between">
              <CardBody className="p-6 sm:p-8 flex flex-col justify-between h-full">
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-allies-light text-allies flex items-center justify-center mb-6 shadow-xs">
                    <Compass className="w-7 h-7" />
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    <h3 className="text-2xl font-bold text-stone-900">Allies' Space</h3>
                    <Badge variant="allies" dot>Action</Badge>
                  </div>
                  <p className="text-sm text-stone-600 leading-relaxed mb-6 font-normal">
                    Equipping people to become dependable, thoughtful allies who intervene safely, listen constructively, and avoid performative gestures.
                  </p>
                  <ul className="space-y-2.5 text-xs text-stone-600 mb-6">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-allies flex-shrink-0" />
                      <span>The art of active listening without dismissing</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-allies flex-shrink-0" />
                      <span>Bystander intervention & safe de-escalation</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-allies flex-shrink-0" />
                      <span>Scenario-based decision-making dilemmas</span>
                    </li>
                  </ul>
                </div>
                <div className="pt-6 border-t border-stone-100 flex items-center justify-between">
                  <div className="text-xs font-semibold text-allies-dark flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4" />
                    <span>Real-world Practice</span>
                  </div>
                  <Link to="/allies">
                    <Button variant="allies" size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                      Explore Space
                    </Button>
                  </Link>
                </div>
              </CardBody>
            </Card>

            {/* Learning and Change Space */}
            <Card spaceAccent="learning" hoverable className="flex flex-col h-full justify-between">
              <CardBody className="p-6 sm:p-8 flex flex-col justify-between h-full">
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-learning-light text-learning flex items-center justify-center mb-6 shadow-xs">
                    <Sparkles className="w-7 h-7" />
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    <h3 className="text-2xl font-bold text-stone-900">Learning & Change</h3>
                    <Badge variant="learning" dot>Growth</Badge>
                  </div>
                  <p className="text-sm text-stone-600 leading-relaxed mb-6 font-normal">
                    Challenging social constructs, unlearning stereotypes, deconstructing unconscious bias, and exploring alternate lived realities.
                  </p>
                  <ul className="space-y-2.5 text-xs text-stone-600 mb-6">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-learning flex-shrink-0" />
                      <span>How labels & conditioning shape perceptions</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-learning flex-shrink-0" />
                      <span>Perspective-taking journeys & empathy calibration</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-learning flex-shrink-0" />
                      <span>Reflective prompts to challenge assumptions</span>
                    </li>
                  </ul>
                </div>
                <div className="pt-6 border-t border-stone-100 flex items-center justify-between">
                  <div className="text-xs font-semibold text-learning-dark flex items-center gap-1.5">
                    <Compass className="w-4 h-4" />
                    <span>Critical Reflection</span>
                  </div>
                  <Link to="/learning">
                    <Button variant="learning" size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                      Explore Space
                    </Button>
                  </Link>
                </div>
              </CardBody>
            </Card>
          </div>
        </div>
      </section>

      {/* 3. Educational Approach Section */}
      <section className="py-20 px-4 bg-stone-50 border-b border-stone-200/80">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="brand" size="md">Pedagogical Philosophy</Badge>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 mt-3 mb-6 tracking-tight">
                Education built on explanation, not shame or scores.
              </h2>
              <p className="text-base text-stone-600 leading-relaxed mb-6">
                Most platforms reduce human issues to binary tests or dry academic articles. Beyond Labels uses scenario-based decision making, in-depth contextual feedback, and private reflection.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5 p-4 rounded-xl bg-white border border-stone-200 shadow-xs">
                  <div className="p-2 rounded-lg bg-amber-50 text-amber-700 flex-shrink-0">
                    <Lightbulb className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900 text-sm">Deep Explanations Over Right/Wrong Scores</h4>
                    <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                      Every scenario choice explains <em>why</em> a given response heals, dismisses, escalates, or protects, fostering true understanding rather than memorization.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4 rounded-xl bg-white border border-stone-200 shadow-xs">
                  <div className="p-2 rounded-lg bg-emerald-50 text-emerald-700 flex-shrink-0">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900 text-sm">Zero Leaderboards or Competitive Pressure</h4>
                    <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                      Personal growth is not a game. We do not use public ranks, scoreboards, or badges that incentivize performative virtue.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4 rounded-xl bg-white border border-stone-200 shadow-xs">
                  <div className="p-2 rounded-lg bg-blue-50 text-blue-700 flex-shrink-0">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900 text-sm">Actionable Checklists & Coping Protocols</h4>
                    <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                      Practical, step-by-step guides for real-world situations—such as handling workplace exclusion or establishing personal emotional boundaries.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Preview Card Simulation */}
            <div className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 shadow-elevated">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-allies uppercase tracking-wider">Scenario Dilemma Preview</span>
                <Badge variant="allies">Allies' Space</Badge>
              </div>
              <h3 className="font-bold text-lg text-stone-900 mb-3">
                "A coworker casually uses a derogatory stereotype during a team lunch. How do you respond?"
              </h3>
              <p className="text-xs text-stone-500 mb-6 leading-relaxed">
                Evaluate the impact of your intervention before responding:
              </p>

              <div className="space-y-3 mb-6">
                <div className="p-3.5 rounded-xl border border-stone-200 bg-stone-50/60 text-xs text-stone-700 hover:border-allies-border hover:bg-allies-light/40 transition-colors cursor-pointer">
                  A. Laugh uncomfortably and change the topic immediately to avoid tension.
                </div>
                <div className="p-3.5 rounded-xl border border-allies bg-allies-light/60 text-xs text-allies-dark font-medium shadow-xs">
                  B. Pause and ask calmly: "What do you mean by that?" to invite reflection without public humiliation.
                </div>
                <div className="p-3.5 rounded-xl border border-stone-200 bg-stone-50/60 text-xs text-stone-700 hover:border-allies-border hover:bg-allies-light/40 transition-colors cursor-pointer">
                  C. Stay silent in the moment, then check in privately with affected colleagues afterward.
                </div>
              </div>

              <div className="p-4 rounded-xl bg-blue-50/80 border border-blue-200 text-xs text-blue-950 leading-relaxed">
                <strong className="block text-blue-900 font-semibold mb-1">Why Choice B is Constructive:</strong>
                Asking for clarification prompts the speaker to examine their assumption without instantly putting them on the defensive, de-escalating casual bias effectively.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Support Directory Spotlight */}
      <section className="py-20 px-4 bg-white border-b border-stone-200/80">
        <div className="max-w-6xl mx-auto">
          <div className="rounded-3xl bg-gradient-to-br from-stone-900 via-stone-950 to-stone-900 text-white p-8 sm:p-12 shadow-elevated relative overflow-hidden">
            <div className="max-w-2xl relative z-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-950 text-emerald-400 border border-emerald-800/80 mb-4">
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Nigeria Support Directory</span>
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
                Real help. Verified services. Immediate access.
              </h2>
              <p className="text-stone-300 text-sm sm:text-base leading-relaxed mb-8">
                In difficult moments, finding legitimate support should not be difficult. Our vetted directory connects you directly with crisis hotlines, free mental health clinics, legal defense centers, and shelter networks across Nigeria.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="tel:112"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm shadow-sm transition-colors"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Call 112 (National Emergency)</span>
                </a>
                <Link to="/support">
                  <Button
                    variant="outline"
                    size="md"
                    className="text-stone-200 border-stone-700 hover:bg-stone-800 hover:text-white"
                  >
                    Browse Support Directory
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Non-Negotiable Safety & Privacy Pillars */}
      <section className="py-20 px-4 bg-stone-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <Badge variant="brand" size="md">Ethical Guardrails</Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 mt-3 mb-4 tracking-tight">
              Safety as an architectural foundation, not an afterthought.
            </h2>
            <p className="text-base text-stone-600 leading-relaxed">
              We recognize that platforms dealing with trauma and marginalization require uncompromising ethical boundaries to protect our community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-stone-200 shadow-soft">
              <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center mb-4">
                <EyeOff className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-stone-900 mb-2">Confidential Membership</h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Joining the Support Space is private by default. Your membership is never publicly visible to other members or serialized in public profiles.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-stone-200 shadow-soft">
              <div className="w-12 h-12 rounded-xl bg-red-50 text-red-700 flex items-center justify-center mb-4">
                <MessageSquareOff className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-stone-900 mb-2">Zero Direct Messaging</h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                To protect vulnerable members from grooming, harassment, or secondary trauma, private member-to-member direct messaging is permanently excluded.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-stone-200 shadow-soft">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4">
                <Lock className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-stone-900 mb-2">Data Minimization</h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                We do not collect personal trauma narratives, legal IDs, or demographic trackers. You are free to use a pseudonym and explore openly.
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link to="/about">
              <Button variant="ghost" size="md" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Read Our Full Mission & Safeguarding Commitments
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
