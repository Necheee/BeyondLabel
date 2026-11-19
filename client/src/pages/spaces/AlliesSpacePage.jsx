import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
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
  Bookmark, 
  Users, 
  MessageCircle, 
  Clock, 
  Shield, 
  Heart, 
  Smile,
  BookOpen 
} from 'lucide-react';
import Button from '../../components/common/Button';
import Card, { CardHeader, CardBody } from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import { api } from '../../services/api';
import { useToast } from '../../context/ToastContext';

export default function AlliesSpacePage() {
  const { showToast } = useToast();
  const [activeScenarioIndex, setActiveScenarioIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState(null);
  const [articles, setArticles] = useState([]);
  const [loadingArticles, setLoadingArticles] = useState(true);

  useEffect(() => {
    async function loadArticles() {
      setLoadingArticles(true);
      try {
        const res = await api.getArticles({ space: 'allies' });
        if (res?.success) {
          setArticles(res.data);
        }
      } catch (err) {
        console.error('Failed to load allies articles', err);
      } finally {
        setLoadingArticles(false);
      }
    }
    loadArticles();
  }, []);

  const scenarios = [
    {
      id: 'group-chat',
      title: 'The Group Chat Mockery',
      tag: 'Online & Friends',
      prompt: 'Someone in your WhatsApp group sends a mean meme mocking someone\'s accent and family background. Several people reply with laughing emojis. The person goes quiet. What do you do?',
      options: [
        {
          id: 'opt-1a',
          text: 'Privately message them: "Hey, don\'t mind them, you know how people can be. Just laugh it off."',
          isHelpful: false,
          feedback: 'Telling someone to "laugh off" humiliation can make them feel that their real pain isn\'t valid or that nobody cares enough to challenge the teasing.',
        },
        {
          id: 'opt-1b',
          text: 'Send a quick public message in the group: "Come on everyone, that crossed the line. Let\'s drop it," and then text them privately after to check in.',
          isHelpful: true,
          feedback: 'Thoughtful response! It breaks the momentum of the teasing publicly without starting a toxic brawl, and offers real private comfort to the person.',
        },
        {
          id: 'opt-1c',
          text: 'Start cussing out the person who sent the meme in ALL CAPS with personal insults.',
          isHelpful: false,
          feedback: 'Escalating into aggressive counter-bullying usually turns the chat into chaos, draws more negative attention to the person, and makes resolving things harder.',
        },
      ],
    },
    {
      id: 'gathering-exclusion',
      title: 'Left Out at a Gathering',
      tag: 'Everyday Moments',
      prompt: 'You notice someone standing or sitting by themselves at a social event or office lunch, visibly uncomfortable while people around them are whispering and laughing. What is a quick, safe move?',
      options: [
        {
          id: 'opt-2a',
          text: 'Walk over, sit with the person, say hello with a warm smile, and ask: "Hey, mind if I join you? How has your week been?"',
          isHelpful: true,
          feedback: 'Brilliant! This is the "Distract" technique. You immediately take away the awkwardness and give the person warm social support without drama.',
        },
        {
          id: 'opt-2b',
          text: 'Stare down the whispering group with an angry glare from across the room for 10 minutes.',
          isHelpful: false,
          feedback: 'Silent tension doesn\'t help the person who feels isolated and might just prompt the others to whisper even more when you look away.',
        },
        {
          id: 'opt-2c',
          text: 'Walk up to the group and loudly yell: "Why are you all so petty and immature?"',
          isHelpful: false,
          feedback: 'Direct aggressive confrontation often turns into an argument. It\'s almost always better to prioritize the comfort and safety of the person first.',
        },
      ],
    },
    {
      id: 'family-gathering',
      title: 'A Hurtful Comment at Dinner',
      tag: 'Family & Home',
      prompt: 'During a family dinner, an older relative makes a sharp, mocking comment about a cousin\'s career choice and unmarried status. The cousin looks down at their plate in silence. How can you defuse the room?',
      options: [
        {
          id: 'opt-3a',
          text: 'Gently change the subject: "Actually, what she is working on in tech is really cool—tell them about that new project you started!"',
          isHelpful: true,
          feedback: 'Excellent! Redirecting with pride protects your cousin from shame and shifts the spotlight to their strengths without starting a family war.',
        },
        {
          id: 'opt-3b',
          text: 'Look down at your phone in complete silence so nobody turns their attention toward you.',
          isHelpful: false,
          feedback: 'While keeping your head down is understandable when feeling nervous, total silence makes the person being targeted feel completely alone in the room.',
        },
        {
          id: 'opt-3c',
          text: 'Kick the relative under the table and scream that they are ruining everyone\'s evening.',
          isHelpful: false,
          feedback: 'Physical or verbal lash-outs create immediate chaos and usually result in the targeted cousin being blamed for the drama.',
        },
      ],
    },
  ];

  const currentScenario = scenarios[activeScenarioIndex];
  const selectedOption = currentScenario.options.find(opt => opt.id === selectedOptionId);

  const bystanderTechniques = [
    {
      name: 'Direct',
      actionWord: 'Speak Up Calmly',
      color: 'bg-blue-50 border-blue-200 text-blue-900',
      badgeColor: 'bg-blue-100 text-blue-800',
      example: '"Hey, that comment crossed the line. Let\'s drop it."',
      desc: 'If it feels safe, say a short, calm sentence to stop the teasing without getting into an argument.',
    },
    {
      name: 'Distract',
      actionWord: 'Change the Focus',
      color: 'bg-amber-50 border-amber-200 text-amber-900',
      badgeColor: 'bg-amber-100 text-amber-800',
      example: '"Hey Sarah, did you get that email earlier today?"',
      desc: 'Interrupt the awkward moment by changing the topic, dropping a notebook, or asking the person to walk with you.',
    },
    {
      name: 'Delegate',
      actionWord: 'Get Trusted Help',
      color: 'bg-emerald-50 border-emerald-200 text-emerald-900',
      badgeColor: 'bg-emerald-100 text-emerald-800',
      example: '"Let\'s alert a manager, venue staff, or trusted friend nearby."',
      desc: 'When things feel risky or might get physical, quickly bring in someone who can help restore safety.',
    },
    {
      name: 'Delay',
      actionWord: 'Check In After',
      color: 'bg-purple-50 border-purple-200 text-purple-900',
      badgeColor: 'bg-purple-100 text-purple-800',
      example: '"I saw what happened. That wasn\'t cool. Are you okay?"',
      desc: 'If you could not do anything in the moment, reach out right after. Knowing someone noticed means the world.',
    },
  ];

  const allyshipTips = [
    {
      title: 'Backing Up People in Group Discussions',
      desc: 'When quiet group members are spoken over or ignored, invite them in: "Hold on, I really want to hear what David was saying."',
      tag: 'Teamwork',
      icon: Users,
      color: 'border-blue-200 bg-blue-50/50',
    },
    {
      title: 'Looking Out for Each Other After Dark',
      desc: 'Sticking together after evening outings, overtime shifts, or community events gives peace of mind and keeps everyone safe.',
      tag: 'Safety First',
      icon: Shield,
      color: 'border-emerald-200 bg-emerald-50/50',
    },
    {
      title: 'Shutting Down Gossip Before It Spreads',
      desc: 'A simple "I don\'t think that\'s fair to say when they aren\'t here" can kill a toxic rumor instantly.',
      tag: 'Integrity',
      icon: Heart,
      color: 'border-amber-200 bg-amber-50/50',
    },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* 1. Space Hero Banner - Clean, Dynamic, Action-Oriented (No Image Clutter) */}
      <section className="bg-gradient-to-b from-blue-100/60 via-indigo-50/40 to-white border-b border-blue-200/80 py-12 md:py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100 border border-blue-200 text-blue-900 text-xs sm:text-sm font-semibold mb-4 shadow-xs">
                <Compass className="w-4 h-4 text-blue-600" />
                <span>Allies' Space • Having Each Other's Back</span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4 leading-tight">
                Be the person who stands up <br className="hidden sm:inline" />
                when it matters most.
              </h1>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal mb-6 max-w-2xl">
                You don't have to start a fight or make a huge scene to make a difference. Learn easy, realistic ways to back up your friends, shut down mean jokes, and help anyone feel like they belong.
              </p>
              
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  variant="allies"
                  size="md"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                  onClick={() => {
                    const el = document.getElementById('scenarios-section');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Try Everyday Dilemmas
                </Button>
                <div className="inline-flex items-center gap-1.5 text-xs text-slate-600 font-medium px-3 py-1.5 bg-white rounded-xl border border-slate-200">
                  <Shield className="w-4 h-4 text-blue-500" />
                  <span>Practical, safe, non-violent tactics</span>
                </div>
              </div>
            </div>

            {/* Right Stat Card (Clean & Focused) */}
            <div className="lg:col-span-4">
              <div className="rounded-3xl bg-white border-2 border-blue-200 shadow-soft p-6 sm:p-7">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">Fast Fact</span>
                  <Badge variant="allies" dot>Research</Badge>
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-2">
                  57%
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-slate-900 leading-snug mb-2">
                  Over half of bullying incidents stop within 10 seconds when a peer steps in calmly.
                </p>
                <p className="text-xs text-slate-500 leading-relaxed">
                  You don't need a confrontation. A simple, calm sentence or friendly distraction shifts the whole dynamic.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. The 4 Ds of Safe Intervention */}
      <section className="py-16 px-4 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-2">
              The 4 Calm Moves
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
              Four Safe Ways to Help (The 4 Ds)
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Never put yourself in danger. Pick the move that feels right for the situation:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bystanderTechniques.map((tech) => (
              <div
                key={tech.name}
                className={`p-6 rounded-3xl border transition-all duration-200 hover:shadow-soft flex flex-col justify-between ${tech.color}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl font-black text-slate-800">{tech.name}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${tech.badgeColor}`}>
                      {tech.actionWord}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 mb-4 leading-relaxed">
                    {tech.desc}
                  </p>
                </div>
                
                <div className="p-3 rounded-xl bg-white/90 border border-slate-200/80">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                    What to say:
                  </span>
                  <p className="text-xs font-semibold text-slate-900 italic">
                    {tech.example}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Everyday Dilemmas Practice */}
      <section id="scenarios-section" className="py-16 px-4 bg-slate-50 border-b border-slate-200">
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-2">
              Everyday Dilemmas
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
              What Would You Do?
            </h2>
            <p className="text-sm text-slate-600">
              Pick a real situation and see what happens. Discover what genuinely helps someone and what can accidentally make things worse.
            </p>
          </div>

          {/* Scenario Tabs */}
          <div className="flex items-center justify-center gap-2 mb-6">
            {scenarios.map((sc, idx) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => {
                  setActiveScenarioIndex(idx);
                  setSelectedOptionId(null);
                }}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  activeScenarioIndex === idx
                    ? 'bg-blue-600 text-white shadow-soft'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {sc.title}
              </button>
            ))}
          </div>

          {/* Scenario Card */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-elevated p-6 sm:p-8">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">
                {currentScenario.tag}
              </span>
              <Badge variant="allies">Interactive</Badge>
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-6 leading-relaxed">
              "{currentScenario.prompt}"
            </h3>

            {/* Options */}
            <div className="space-y-3 mb-6">
              {currentScenario.options.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelectedOptionId(opt.id)}
                  className={`w-full text-left p-4 rounded-2xl border text-xs sm:text-sm transition-all cursor-pointer ${
                    selectedOptionId === opt.id
                      ? 'border-blue-600 bg-blue-50/70 text-slate-900 font-semibold shadow-xs'
                      : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50/60 text-slate-700'
                  }`}
                >
                  {opt.text}
                </button>
              ))}
            </div>

            {/* Feedback Box */}
            {selectedOption ? (
              <div
                className={`p-5 rounded-2xl border text-xs sm:text-sm leading-relaxed animate-slide-up ${
                  selectedOption.isHelpful
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                    : 'bg-amber-50 border-amber-300 text-amber-950'
                }`}
              >
                <div className="flex items-center gap-2 font-bold mb-1.5">
                  {selectedOption.isHelpful ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      <span className="text-emerald-900 font-extrabold">Helpful & Safe Move!</span>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="w-5 h-5 text-amber-600" />
                      <span className="text-amber-900 font-extrabold">Why This Might Cause Harm:</span>
                    </>
                  )}
                </div>
                <p>{selectedOption.feedback}</p>
              </div>
            ) : (
              <p className="text-xs text-slate-400 text-center italic py-2">
                Click one of the options above to check if it's the most effective response.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 4. Good Intentions vs. Real Help (Contrast Table) */}
      <section className="py-16 px-4 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-2">
              Conversations That Heal
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
              Helpful Words vs. Things That Accidentally Hurt
            </h2>
            <p className="text-sm text-slate-600">
              When friends share pain, we often mean well but use words that shut them down:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Red Box: Unhelpful */}
            <div className="p-6 sm:p-8 rounded-3xl bg-rose-50/50 border border-rose-200 shadow-xs">
              <div className="flex items-center gap-2 text-rose-800 font-bold text-base mb-4">
                <VolumeX className="w-5 h-5 text-rose-600" />
                <span>Things we say that accidentally hurt</span>
              </div>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-700">
                <li className="p-3 rounded-xl bg-white border border-rose-100 shadow-xs">
                  <span className="font-semibold text-rose-900 block mb-0.5">"Just ignore them, they don't mean it."</span>
                  <span className="text-xs text-slate-500">Makes the person feel like they shouldn't complain or that their feelings are unimportant.</span>
                </li>
                <li className="p-3 rounded-xl bg-white border border-rose-100 shadow-xs">
                  <span className="font-semibold text-rose-900 block mb-0.5">"Why didn't you speak up right then?"</span>
                  <span className="text-xs text-slate-500">Blames the victim for freezing or being shocked instead of validating how scary it was.</span>
                </li>
                <li className="p-3 rounded-xl bg-white border border-rose-100 shadow-xs">
                  <span className="font-semibold text-rose-900 block mb-0.5">"At least it wasn't as bad as what happened to me..."</span>
                  <span className="text-xs text-slate-500">Turns the attention to yourself instead of giving them space to be heard.</span>
                </li>
              </ul>
            </div>

            {/* Green Box: Helpful */}
            <div className="p-6 sm:p-8 rounded-3xl bg-emerald-50/50 border border-emerald-200 shadow-xs">
              <div className="flex items-center gap-2 text-emerald-800 font-bold text-base mb-4">
                <Volume2 className="w-5 h-5 text-emerald-600" />
                <span>Kinder things to say (when words fail you)</span>
              </div>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-700">
                <li className="p-3 rounded-xl bg-white border border-emerald-100 shadow-xs">
                  <span className="font-semibold text-emerald-900 block mb-0.5">"I'm so sorry that happened. That was completely unfair."</span>
                  <span className="text-xs text-slate-500">Immediately validates their experience and lets them know they aren't alone.</span>
                </li>
                <li className="p-3 rounded-xl bg-white border border-emerald-100 shadow-xs">
                  <span className="font-semibold text-emerald-900 block mb-0.5">"I'm right here with you. Do you want to vent or just chill?"</span>
                  <span className="text-xs text-slate-500">Gives them control over what they need without forcing them to talk before they're ready.</span>
                </li>
                <li className="p-3 rounded-xl bg-white border border-emerald-100 shadow-xs">
                  <span className="font-semibold text-emerald-900 block mb-0.5">"Would you like me to go with you to talk to someone about it?"</span>
                  <span className="text-xs text-slate-500">Offers solid backup so they don't have to face difficult meetings alone.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Live Guides from Database for Allies */}
      <section className="py-16 px-4 bg-blue-50/30 border-b border-blue-100">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold text-blue-700 uppercase tracking-wider block mb-1">
                Reading Library
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Allies' Guides & Advice
              </h2>
            </div>
            <Link to="/articles?space=allies">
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
                  className="rounded-3xl bg-white border-2 border-blue-100 hover:border-blue-300 shadow-soft hover:shadow-elevated transition-all p-7 flex flex-col justify-between group cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <Badge variant="allies">{art.category?.name || 'Action Guide'}</Badge>
                      <span className="text-xs text-slate-400 font-medium flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{art.readTimeMinutes} min read</span>
                      </span>
                    </div>

                    <h3 className="font-extrabold text-slate-900 text-lg mb-2 leading-snug group-hover:text-blue-700 transition-colors">
                      {art.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal mb-6">
                      {art.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-700">
                    <span>Read Full Guide</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 6. Clean Actionable Allyship Habits (No Image Clutter) */}
      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-2">
              Small Everyday Habits
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
              Everyday Acts of Kindness
            </h2>
            <p className="text-sm text-slate-600">
              Backing someone up isn't a performance—it's the small, kind habits you practice every single week:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {allyshipTips.map((tip) => {
              const IconComponent = tip.icon;
              return (
                <div 
                  key={tip.title}
                  className={`rounded-3xl border-2 p-7 shadow-soft flex flex-col justify-between ${tip.color}`}
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-white text-blue-700 flex items-center justify-center mb-5 shadow-xs">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold text-blue-700 uppercase tracking-wider block mb-1">
                      {tip.tag}
                    </span>
                    <h3 className="font-bold text-slate-900 text-base mb-3 leading-snug">
                      {tip.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                      {tip.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
