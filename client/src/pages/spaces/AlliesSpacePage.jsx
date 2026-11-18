import React, { useState } from 'react';
import { 
  Compass, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight, 
  Lightbulb, 
  Volume2, 
  VolumeX, 
  ShieldAlert, 
  HelpCircle,
  Bookmark
} from 'lucide-react';
import Button from '../../components/common/Button';
import Card, { CardHeader, CardBody } from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import { useToast } from '../../context/ToastContext';

export default function AlliesSpacePage() {
  const { showToast } = useToast();
  const [selectedOption, setSelectedOption] = useState(null);

  const scenarioQuestions = [
    {
      id: 'opt-a',
      text: 'Tell the target: "Don\'t take it too personally, they probably didn\'t mean it like that."',
      isHelpful: false,
      feedback: 'Harmful / Dismissive: Minimizing someone\'s experience invalidates their pain and can make them feel isolated or gaslit, even if intentions were gentle.',
    },
    {
      id: 'opt-b',
      text: 'Ask the target privately: "I noticed that comment earlier and it didn\'t sit right with me. How are you doing, and would you like me to back you up?"',
      isHelpful: true,
      feedback: 'Supportive & Constructive: Validates their reality, offers solidarity, and respects their agency without imposing an unwanted public confrontation.',
    },
    {
      id: 'opt-c',
      text: 'Aggressively confront the offender loudly in front of the entire group immediately.',
      isHelpful: false,
      feedback: 'Risky / Escalating: While intervening is vital, aggressive escalation without assessing the victim\'s safety can cause retaliatory harm to the target.',
    },
  ];

  const bystanderTechniques = [
    {
      name: 'Direct',
      subtitle: 'Speak up in the moment',
      desc: 'Calmly state that the comment or behavior is inappropriate: "That comment is hurtful, let\'s focus on our work."',
    },
    {
      name: 'Distract',
      subtitle: 'Interrupt the hostile momentum',
      desc: 'Change the subject, ask the target a completely unrelated question, or invite them to step away with you.',
    },
    {
      name: 'Delegate',
      subtitle: 'Enlist trusted support',
      desc: 'Notify an authoritative figure, HR representative, team lead, or security who can intervene safely.',
    },
    {
      name: 'Delay',
      subtitle: 'Check in afterward',
      desc: 'If unable to intervene safely during the event, connect immediately after: "I saw what happened. Are you okay?"',
    },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* 1. Space Hero Banner */}
      <section className="bg-gradient-to-b from-allies-light via-blue-50/40 to-stone-50 border-b border-allies-border/60 py-12 md:py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-allies-border text-allies-dark text-xs font-semibold mb-4 shadow-xs">
                <Compass className="w-4 h-4 text-allies" />
                <span>Allies' Space • Active Solidarity</span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-900 tracking-tight mb-4">
                Turning good intentions into <br className="hidden sm:inline" />
                meaningful, safe support.
              </h1>
              <p className="text-base sm:text-lg text-stone-600 leading-relaxed font-normal">
                Learn how to listen without dismissing, intervene safely as a bystander, and understand why specific responses heal while others inadvertently cause harm.
              </p>
            </div>

            {/* Membership Card */}
            <div className="p-6 rounded-2xl bg-white border border-allies-border shadow-soft md:w-80 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-stone-400 uppercase tracking-wider">Space Status</span>
                  <Badge variant="allies" dot>Active Practice</Badge>
                </div>
                <h3 className="font-bold text-stone-900 text-sm mb-1">Join the Allies' Community</h3>
                <p className="text-xs text-stone-500 mb-4 leading-relaxed">
                  Track your scenario completions, access situational decision tools, and receive regular allyship scenario updates.
                </p>
              </div>
              <Button
                variant="allies"
                size="md"
                className="w-full"
                onClick={() => showToast('Membership in Allies Space is active.', 'success')}
              >
                Join Allies' Space (Free)
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. The 4 Ds of Safe Bystander Intervention */}
      <section className="py-16 px-4 bg-white border-b border-stone-200">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge variant="allies">Bystander Methodology</Badge>
            <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 mt-2 mb-3">
              The 4 Core Strategies of Safe Intervention
            </h2>
            <p className="text-sm text-stone-600">
              You do not have to be confrontational or put yourself at risk to stop bullying or harassment. Choose the strategy that matches situational safety:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bystanderTechniques.map((tech) => (
              <div
                key={tech.name}
                className="p-6 rounded-2xl bg-stone-50 border border-stone-200/80 shadow-xs hover:border-allies transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-allies-light text-allies font-bold flex items-center justify-center mb-4 text-sm">
                  {tech.name[0]}
                </div>
                <h3 className="font-bold text-base text-stone-900 mb-1">{tech.name}</h3>
                <div className="text-xs font-semibold text-allies mb-3">{tech.subtitle}</div>
                <p className="text-xs text-stone-600 leading-relaxed">{tech.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Interactive Scenario Exercise */}
      <section className="py-16 px-4 max-w-4xl mx-auto w-full">
        <div className="text-center max-w-xl mx-auto mb-10">
          <Badge variant="allies" dot>Interactive Scenario</Badge>
          <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 mt-2 mb-3">
            Situational Allyship Decision Practice
          </h2>
          <p className="text-sm text-stone-600">
            Select how you would respond to see the detailed explanatory feedback:
          </p>
        </div>

        <Card spaceAccent="allies" className="shadow-elevated p-6 sm:p-8">
          <span className="text-xs font-bold text-allies uppercase tracking-wider block mb-2">
            Workplace & Social Dilemma #101
          </span>
          <h3 className="text-xl font-bold text-stone-900 mb-6 leading-snug">
            "A colleague expresses feeling targeted and constantly interrupted in team meetings because of their background. How do you respond?"
          </h3>

          <div className="space-y-3 mb-6">
            {scenarioQuestions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSelectedOption(opt)}
                className={`w-full text-left p-4 rounded-xl border text-sm transition-all cursor-pointer ${
                  selectedOption?.id === opt.id
                    ? 'border-allies bg-allies-light/60 text-stone-900 font-medium shadow-xs'
                    : 'border-stone-200 hover:border-allies-border hover:bg-stone-50 text-stone-700'
                }`}
              >
                {opt.text}
              </button>
            ))}
          </div>

          {selectedOption ? (
            <div
              className={`p-5 rounded-2xl border text-xs sm:text-sm leading-relaxed animate-slide-up ${
                selectedOption.isHelpful
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : 'bg-amber-50 border-amber-200 text-amber-950'
              }`}
            >
              <div className="flex items-center gap-2 font-bold mb-1">
                {selectedOption.isHelpful ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span className="text-emerald-800">Constructive Response</span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-4 h-4 text-amber-600" />
                    <span className="text-amber-800">Why This Response May Be Unhelpful</span>
                  </>
                )}
              </div>
              <p>{selectedOption.feedback}</p>
            </div>
          ) : (
            <p className="text-xs text-stone-400 text-center italic">
              Click an option above to examine why that choice helps or hinders.
            </p>
          )}
        </Card>
      </section>

      {/* 4. Active Listening Contrast Guide */}
      <section className="py-16 px-4 bg-stone-50 border-t border-stone-200">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge variant="allies">Communication Contrast</Badge>
            <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 mt-2 mb-3">
              Helpful vs. Well-Meaning But Dismissive Responses
            </h2>
            <p className="text-sm text-stone-600">
              Good intentions often fail when we instinctively offer toxic positivity instead of validation:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-red-200/80 shadow-xs">
              <div className="flex items-center gap-2 text-red-700 font-bold text-base mb-4">
                <VolumeX className="w-5 h-5" />
                <span>Dismissive or Unhelpful Responses</span>
              </div>
              <ul className="space-y-3 text-xs sm:text-sm text-stone-600">
                <li className="p-2.5 rounded-lg bg-red-50/60 border border-red-100">
                  "At least you still have your job/friends; look on the bright side!"
                </li>
                <li className="p-2.5 rounded-lg bg-red-50/60 border border-red-100">
                  "I know exactly how you feel, the same thing happened to me once..."
                </li>
                <li className="p-2.5 rounded-lg bg-red-50/60 border border-red-100">
                  "Why didn't you say something right then and there?"
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-emerald-200/80 shadow-xs">
              <div className="flex items-center gap-2 text-emerald-700 font-bold text-base mb-4">
                <Volume2 className="w-5 h-5" />
                <span>Empathetic & Supportive Responses</span>
              </div>
              <ul className="space-y-3 text-xs sm:text-sm text-stone-600">
                <li className="p-2.5 rounded-lg bg-emerald-50/60 border border-emerald-100">
                  "I am so sorry you had to experience that. Thank you for sharing it with me."
                </li>
                <li className="p-2.5 rounded-lg bg-emerald-50/60 border border-emerald-100">
                  "That sounds genuinely painful and unfair. I am here to support you however you need."
                </li>
                <li className="p-2.5 rounded-lg bg-emerald-50/60 border border-emerald-100">
                  "Would you like to talk through it, or would you prefer a distraction right now?"
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
