import React, { useState } from 'react';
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
  Bookmark
} from 'lucide-react';
import Button from '../../components/common/Button';
import Card, { CardHeader, CardBody } from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Textarea from '../../components/common/Textarea';
import { useToast } from '../../context/ToastContext';

export default function LearningSpacePage() {
  const { showToast } = useToast();
  const [reflectionText, setReflectionText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const learningPillars = [
    {
      title: 'The Anatomy of Labels',
      desc: 'How linguistic shortcuts reduce whole human beings into flat caricatures, justifying exclusion and casual cruelty.',
      tag: 'Linguistics & Society',
    },
    {
      title: 'Deconstructing Cognitive Bias',
      desc: 'Understanding the psychological mechanisms of confirmation bias, in-group favoritism, and fundamental attribution error.',
      tag: 'Cognitive Science',
    },
    {
      title: 'Perspective-Taking in Practice',
      desc: 'Walking in the shoes of individuals living with invisible disabilities, economic marginalization, or cultural alienation.',
      tag: 'Empathy Building',
    },
    {
      title: 'Unlearning Conditioning',
      desc: 'Examining cultural dogmas and societal expectations passed down through generations without critical scrutiny.',
      tag: 'Social Growth',
    },
  ];

  const handleSaveReflection = (e) => {
    e.preventDefault();
    if (!reflectionText.trim()) {
      showToast('Please enter your reflection before saving.', 'warning');
      return;
    }
    setSubmitted(true);
    showToast('Your reflection was saved privately to your local journal.', 'success');
  };

  return (
    <div className="flex flex-col w-full">
      {/* 1. Space Hero Banner */}
      <section className="bg-gradient-to-b from-learning-light via-purple-50/40 to-stone-50 border-b border-learning-border/60 py-12 md:py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-learning-border text-learning-dark text-xs font-semibold mb-4 shadow-xs">
                <Sparkles className="w-4 h-4 text-learning" />
                <span>Learning & Change • Critical Introspection</span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-900 tracking-tight mb-4">
                Challenging assumptions. <br className="hidden sm:inline" />
                Unlearning prejudice without shame.
              </h1>
              <p className="text-base sm:text-lg text-stone-600 leading-relaxed font-normal">
                Explore how language, social conditioning, and cognitive stereotypes shape our perception of others—and discover how small shifts in awareness inspire lasting cultural change.
              </p>
            </div>

            {/* Membership Card */}
            <div className="p-6 rounded-2xl bg-white border border-learning-border shadow-soft md:w-80 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-stone-400 uppercase tracking-wider">Space Status</span>
                  <Badge variant="learning" dot>Exploratory</Badge>
                </div>
                <h3 className="font-bold text-stone-900 text-sm mb-1">Learning Community</h3>
                <p className="text-xs text-stone-500 mb-4 leading-relaxed">
                  Join to participate in weekly self-reflection modules, track explored topics, and access guided thought experiments.
                </p>
              </div>
              <Button
                variant="learning"
                size="md"
                className="w-full"
                onClick={() => showToast('Membership in Learning & Change Space is active.', 'success')}
              >
                Join Learning Space (Free)
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Four Exploratory Pillars */}
      <section className="py-16 px-4 bg-white border-b border-stone-200">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge variant="learning">Core Modules</Badge>
            <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 mt-2 mb-3">
              The Path to Deconstruction
            </h2>
            <p className="text-sm text-stone-600">
              Engaging, non-dogmatic learning pathways designed to spark curiosity and expand worldview:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {learningPillars.map((pillar) => (
              <Card key={pillar.title} hoverable spaceAccent="learning" className="flex flex-col justify-between">
                <CardBody className="p-6 flex flex-col justify-between h-full">
                  <div>
                    <Badge variant="learning" size="sm" className="mb-3">{pillar.tag}</Badge>
                    <h3 className="font-bold text-base text-stone-900 mb-2 leading-snug">{pillar.title}</h3>
                    <p className="text-xs text-stone-600 leading-relaxed font-normal">{pillar.desc}</p>
                  </div>
                  <div className="pt-4 border-t border-stone-100 mt-4 flex items-center justify-between">
                    <span className="text-xs font-semibold text-learning-dark">Explore Module</span>
                    <ArrowRight className="w-3.5 h-3.5 text-learning" />
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Interactive Private Reflection Prompt Widget */}
      <section className="py-16 px-4 max-w-4xl mx-auto w-full">
        <div className="text-center max-w-xl mx-auto mb-10">
          <Badge variant="learning" dot>Weekly Reflection</Badge>
          <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 mt-2 mb-3">
            Private Self-Inquiry Prompt
          </h2>
          <p className="text-sm text-stone-600">
            Growth begins with self-honesty. Write your thoughts privately below—your text stays strictly on your device.
          </p>
        </div>

        <Card spaceAccent="learning" className="shadow-elevated p-6 sm:p-8">
          <div className="p-4 rounded-xl bg-purple-50/70 border border-purple-200 mb-6 text-sm text-purple-950 leading-relaxed">
            <strong className="block text-purple-900 font-semibold mb-1">
              "Think about a label someone once assigned to you that felt restrictive or unfair. How did it affect your behavior? Now think: when might you have assigned a similar label to someone else?"
            </strong>
          </div>

          {!submitted ? (
            <form onSubmit={handleSaveReflection} className="space-y-4">
              <Textarea
                placeholder="Write your private reflections here... (No one else will see this)"
                rows={5}
                maxLength={500}
                value={reflectionText}
                onChange={(e) => setReflectionText(e.target.value)}
              />
              <div className="flex items-center justify-between">
                <span className="text-xs text-stone-400">Stored privately in your browser session.</span>
                <Button
                  type="submit"
                  variant="learning"
                  size="md"
                  rightIcon={<Send className="w-4 h-4" />}
                >
                  Save Reflection
                </Button>
              </div>
            </form>
          ) : (
            <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center animate-slide-up">
              <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-3">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-emerald-950 text-base mb-1">Reflection Captured</h4>
              <p className="text-xs text-emerald-800 mb-4 max-w-md mx-auto">
                Acknowledging our own past biases is the highest form of intellectual courage. Thank you for reflecting.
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
        </Card>
      </section>
    </div>
  );
}
