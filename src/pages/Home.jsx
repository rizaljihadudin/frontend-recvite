import { useState } from 'react';
import { Mic } from 'lucide-react';
import UploadCV from '../components/UploadCV';
import ResultCard from '../components/ResultCard';
import Interview from '../components/Interview';
import JobDescriptionInput from '../components/JobDescriptionInput';
import JobMatchCard from '../components/JobMatchCard';
import Drawer from '../components/ui/drawer';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { cn } from '../lib/utils';

const features = [
  { icon: '🔍', label: 'AI Analysis' },
  { icon: '✨', label: 'Smart Improvement' },
  { icon: '🎯', label: 'Job Description Matching' },
  { icon: '🎤', label: 'Mock Interview' },
];

const Home = () => {
  const [result, setResult] = useState(null);
  const [improved, setImproved] = useState('');
  const [matchResult, setMatchResult] = useState(null);
  const [text, setText] = useState('');
  const [activeTab, setActiveTab] = useState('analysis');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleSetResult = (data) => {
    setResult(data);
    setActiveTab('analysis');
  };

  const handleSetImproved = (data) => {
    setImproved(data);
    setActiveTab('improved');
  };

  const handleSetMatchResult = (data) => {
    setMatchResult(data);
    setActiveTab('match');
  };

  const activeTabs = [
    result     && { id: 'analysis', label: '🔍 Analysis' },
    improved   && { id: 'improved', label: '✨ Improved CV' },
    matchResult && { id: 'match',   label: '🎯 JD Match' },
  ].filter(Boolean);

  const hasAnyResult = activeTabs.length > 0;
  const showTabBar = activeTabs.length >= 2;

  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden bg-linear-to-br from-primary/5 via-background to-secondary/30 py-16 sm:py-24">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-primary/10 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-secondary/60 blur-3xl"
        />

        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6">
          <Badge variant="secondary" className="mb-5 px-4 py-1.5 text-sm">
            🚀 AI-Powered Career Development
          </Badge>

          <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Elevate Your Career
            <span className="block text-primary mt-2">With AI</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground leading-relaxed">
            Upload your CV, get in-depth AI analysis, improve it automatically, match it
            to job descriptions, and practice with a personalized mock interview.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
            {features.map(({ icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <span className="text-success text-base">{icon}</span>
                {label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-start">

          {/* Left col — sticky */}
          <div className="space-y-4 lg:sticky lg:top-6">
            <UploadCV
              setResult={handleSetResult}
              setImproved={handleSetImproved}
              text={text}
              setText={setText}
            />

            <JobDescriptionInput
              cvText={text}
              setMatchResult={handleSetMatchResult}
            />

            <Button
              onClick={() => setDrawerOpen(true)}
              disabled={!text.trim()}
              variant="outline"
              className="w-full border-primary text-primary hover:bg-primary hover:text-white disabled:opacity-40"
            >
              <Mic className="mr-2 h-4 w-4" />
              Start Mock Interview
            </Button>
          </div>

          {/* Right col — results */}
          <div>
            {hasAnyResult ? (
              <div className="space-y-4">
                {showTabBar && (
                  <div className="flex overflow-hidden rounded-lg border border-border">
                    {activeTabs.map((tab, i) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={cn(
                          'flex-1 px-4 py-2.5 text-sm font-medium transition-colors',
                          i > 0 && 'border-l border-border',
                          activeTab === tab.id
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-background text-muted-foreground hover:bg-muted'
                        )}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                )}

                {activeTab === 'analysis' && result && (
                  <ResultCard result={result} />
                )}

                {activeTab === 'improved' && improved && (
                  <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                    <h2 className="mb-4 text-xl font-semibold text-foreground">✨ Improved CV</h2>
                    <pre className="whitespace-pre-wrap rounded-lg bg-muted/60 p-5 font-mono text-sm text-foreground leading-relaxed">
                      {improved}
                    </pre>
                  </div>
                )}

                {activeTab === 'match' && matchResult && (
                  <JobMatchCard result={matchResult} />
                )}
              </div>
            ) : (
              <div className="flex min-h-72 flex-col items-center justify-center rounded-xl border-2 border-dashed border-border p-8 text-center">
                <p className="mb-4 text-5xl">📋</p>
                <p className="font-semibold text-foreground">Results appear here</p>
                <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                  Upload your CV then click <strong>Analyze CV</strong>, <strong>Improve CV</strong>,
                  or <strong>Match to Job</strong>
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Interview Drawer */}
      <Drawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="🎤 Mock Interview"
      >
        <Interview cvText={text} />
      </Drawer>

      {/* Footer */}
      <footer className="border-t border-border py-8 text-center">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} RecVite &mdash; Built with ❤️ by the RecVite Team
        </p>
      </footer>
    </main>
  );
};

export default Home;
