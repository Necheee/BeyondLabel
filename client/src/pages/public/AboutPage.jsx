import React from 'react';
import { Link } from 'react-router-dom';
import { 
  HeartHandshake, 
  Compass, 
  Sparkles, 
  ShieldCheck, 
  ShieldAlert, 
  Target, 
  CheckCircle2, 
  ArrowRight, 
  EyeOff, 
  MessageSquareOff, 
  Lock, 
  HelpCircle,
  Users
} from 'lucide-react';
import Button from '../../components/common/Button';
import Card, { CardHeader, CardBody } from '../../components/common/Card';
import Badge from '../../components/common/Badge';

export default function AboutPage() {
  const coreObjectives = [
    {
      num: '01',
      title: 'Provide Supportive Guidance',
      desc: 'Deliver empathetic, actionable, and nonjudgmental resources to individuals coping with bullying, rejection, and exclusion.',
    },
    {
      num: '02',
      title: 'Deconstruct Harmful Labels',
      desc: 'Educate communities on how labels, biases, and societal preconceptions perpetuate marginalization and interpersonal harm.',
    },
    {
      num: '03',
      title: 'Cultivate Perspective-Taking',
      desc: 'Foster genuine understanding of lived experiences across diverse cultural, socioeconomic, and personal backgrounds.',
    },
    {
      num: '04',
      title: 'Teach Practical Intervention',
      desc: 'Equip individuals with concrete, constructive tools to intervene safely, challenge harassment, and support targets of abuse.',
    },
    {
      num: '05',
      title: 'Inspire Introspection & Growth',
      desc: 'Provide structured reflection opportunities that encourage individuals to examine their own attitudes, speech, and habits.',
    },
    {
      num: '06',
      title: 'Dismantle Harmful Assumptions',
      desc: 'Challenge conventional social dogmas and prejudice through evidence-based, compassionate educational frameworks.',
    },
    {
      num: '07',
      title: 'Facilitate Access to Essential Services',
      desc: 'Connect users directly with vetted support organizations, crisis hotlines, and advocacy networks (initially focused on Nigeria).',
    },
    {
      num: '08',
      title: 'Uphold Safety, Trust & Privacy',
      desc: 'Guarantee an accessible, secure, and privacy-first digital sanctuary where personal vulnerability is never exploited or exposed.',
    },
  ];

  return (
    <div className="flex flex-col w-full py-12 px-4 max-w-6xl mx-auto">
      {/* 1. Page Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <Badge variant="brand" size="md">Our Mission & Identity</Badge>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-stone-950 mt-3 mb-6 tracking-tight">
          About Beyond Labels
        </h1>
        <p className="text-base sm:text-lg text-stone-600 leading-relaxed">
          Beyond Labels is an inclusive educational and support platform created to address bullying, rejection, discrimination, harmful stereotypes, and the negative consequences of reductive labelling on individuals and society.
        </p>
      </div>

      {/* 2. Core Philosophy Callout */}
      <div className="p-8 sm:p-10 rounded-3xl bg-brand-50 border border-brand-200/80 shadow-soft mb-16 text-center max-w-4xl mx-auto">
        <span className="text-xs font-bold text-brand-700 uppercase tracking-widest block mb-2">
          The Non-Shaming Philosophy
        </span>
        <blockquote className="text-xl sm:text-2xl font-bold text-brand-950 leading-snug">
          "The platform must educate without shaming, support without pressuring, and encourage change without making users feel attacked."
        </blockquote>
        <p className="text-sm text-brand-800/90 mt-4 leading-relaxed max-w-2xl mx-auto">
          We believe that genuine change occurs when people feel understood and emotionally safe enough to reflect honestly on their assumptions—not when they are ostracized or publicly humiliated.
        </p>
      </div>

      {/* 3. The 8 Core Objectives */}
      <section className="mb-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <Badge variant="brand">Foundational Pillars</Badge>
          <h2 className="text-3xl font-extrabold text-stone-900 mt-2 mb-3">
            The Eight Core Objectives
          </h2>
          <p className="text-sm text-stone-600">
            Every feature, article, and scenario on Beyond Labels directly serves these eight commitments:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {coreObjectives.map((obj) => (
            <div
              key={obj.num}
              className="p-6 rounded-2xl bg-white border border-stone-200/90 shadow-soft hover:shadow-elevated transition-shadow flex flex-col justify-between"
            >
              <div>
                <span className="text-2xl font-extrabold text-brand-300 block mb-3 font-mono">
                  {obj.num}
                </span>
                <h3 className="font-bold text-base text-stone-900 mb-2 leading-snug">
                  {obj.title}
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed font-normal">
                  {obj.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Target Audience */}
      <section className="mb-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <Badge variant="brand">Audience & Inclusivity</Badge>
          <h2 className="text-3xl font-extrabold text-stone-900 mt-2 mb-3">
            Who Beyond Labels is For
          </h2>
          <p className="text-sm text-stone-600">
            Tailored initially for adults aged 18 and above, welcoming three primary groups of users:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card spaceAccent="support">
            <CardBody className="p-6">
              <div className="w-12 h-12 rounded-xl bg-support-light text-support flex items-center justify-center mb-4">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-stone-900 mb-2">Group A: People Seeking Support</h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mb-4">
                Individuals currently experiencing or recovering from bullying, social exclusion, identity-based discrimination, or emotional isolation.
              </p>
              <div className="text-xs font-semibold text-support-dark flex items-center gap-1.5 pt-3 border-t border-stone-100">
                <ShieldCheck className="w-4 h-4" />
                <span>Confidential refuge & coping tools</span>
              </div>
            </CardBody>
          </Card>

          <Card spaceAccent="allies">
            <CardBody className="p-6">
              <div className="w-12 h-12 rounded-xl bg-allies-light text-allies flex items-center justify-center mb-4">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-stone-900 mb-2">Group B: Aspiring Allies</h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mb-4">
                People who want to stand in solidarity with marginalized or targeted persons and want practical guidance on how to intervene safely and listen well.
              </p>
              <div className="text-xs font-semibold text-allies-dark flex items-center gap-1.5 pt-3 border-t border-stone-100">
                <Sparkles className="w-4 h-4" />
                <span>Actionable bystander techniques</span>
              </div>
            </CardBody>
          </Card>

          <Card spaceAccent="learning">
            <CardBody className="p-6">
              <div className="w-12 h-12 rounded-xl bg-learning-light text-learning flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-stone-900 mb-2">Group C: People Seeking Change</h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mb-4">
                Individuals seeking personal and intellectual growth, interested in unpacking how social conditioning, language, and stereotypes influence daily lives.
              </p>
              <div className="text-xs font-semibold text-learning-dark flex items-center gap-1.5 pt-3 border-t border-stone-100">
                <Compass className="w-4 h-4" />
                <span>Critical thinking & perspective shifts</span>
              </div>
            </CardBody>
          </Card>
        </div>
      </section>

      {/* 5. Non-Negotiable Safeguarding Principles */}
      <section className="p-8 sm:p-12 rounded-3xl bg-stone-900 text-white shadow-elevated mb-16">
        <div className="max-w-3xl">
          <Badge variant="warning" className="mb-4">Safeguarding Governance</Badge>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-4">
            Why We Enforce Permanent Safeguarding Boundaries
          </h2>
          <p className="text-stone-300 text-sm leading-relaxed mb-6">
            Beyond Labels is deliberately not a social network or open dating site. Vulnerable users seeking emotional support should never be subjected to predatory behavior, unsolicited messages, or public judgment.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-stone-800/80 border border-stone-700 flex items-start gap-3">
              <MessageSquareOff className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="block text-white font-semibold mb-1">Permanent Direct Messaging Ban:</strong>
                Private member-to-member direct messaging is permanently excluded from all releases to prevent grooming and harassment.
              </div>
            </div>

            <div className="p-4 rounded-xl bg-stone-800/80 border border-stone-700 flex items-start gap-3">
              <EyeOff className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="block text-white font-semibold mb-1">Strict Privacy by Default:</strong>
                Support Space membership is never displayed to other users, in search results, or in serialized user profiles.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Navigation CTA */}
      <div className="text-center pt-4">
        <h3 className="text-xl font-bold text-stone-900 mb-4">Ready to Explore the Platform?</h3>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link to="/support">
            <Button variant="support" size="md">Visit Support Space</Button>
          </Link>
          <Link to="/allies">
            <Button variant="allies" size="md">Visit Allies' Space</Button>
          </Link>
          <Link to="/learning">
            <Button variant="learning" size="md">Visit Learning & Change</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
