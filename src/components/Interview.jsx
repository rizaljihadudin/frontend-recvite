import { useState } from 'react';
import axios from 'axios';
import { Loader2, Mic, Send, RefreshCw } from 'lucide-react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Badge } from './ui/badge';

const Interview = ({ cvText }) => {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const startInterview = async () => {
    if (!cvText?.trim()) return;
    setIsLoading(true);
    setResult(null);
    setAnswer('');
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/ai/question`, { cvText });
      setQuestion(res.data.question);
    } catch {
      // silently fail
    } finally {
      setIsLoading(false);
    }
  };

  const submitAnswer = async () => {
    if (!answer.trim()) return;
    setIsSubmitting(true);
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/ai/evaluate`, { question, answer });
      setResult(res.data);
    } catch {
      // silently fail
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card id="interview">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <Mic className="h-5 w-5 text-primary" />
          Mock Interview
        </CardTitle>
        <CardDescription>
          Practice answering interview questions tailored to your CV
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-5">
        <Button
          onClick={startInterview}
          disabled={!cvText?.trim() || isLoading}
          variant="outline"
          className="border-primary text-primary hover:bg-primary hover:text-white"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Generating question...
            </>
          ) : question ? (
            <>
              <RefreshCw className="h-4 w-4" />
              New Question
            </>
          ) : (
            <>
              <Mic className="h-4 w-4" />
              Start Interview
            </>
          )}
        </Button>

        {question && (
          <div className="space-y-4">
            {/* Question Box */}
            <div className="rounded-xl border border-primary/20 bg-secondary/60 p-5">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
                Interview Question
              </p>
              <p className="text-base font-medium text-foreground leading-relaxed">{question}</p>
            </div>

            {/* Answer Input */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Your Answer</label>
              <Textarea
                rows={5}
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Type your answer here..."
                className="resize-none"
              />
            </div>

            <Button
              onClick={submitAnswer}
              disabled={!answer.trim() || isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Evaluating...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Submit Answer
                </>
              )}
            </Button>
          </div>
        )}

        {/* Result */}
        {result && !result.raw && (
          <div className="rounded-xl border border-border bg-card p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-foreground">Answer Evaluation</h4>
              <Badge
                variant={
                  result.score >= 7 ? 'success' : result.score >= 5 ? 'warning' : 'destructive'
                }
              >
                Skor: {result.score}/10
              </Badge>
            </div>
            <p className="text-sm text-foreground leading-relaxed">{result.feedback}</p>
            {result.improvement && (
              <div className="rounded-lg bg-secondary/70 border border-primary/10 p-4">
                <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-primary">
                  How to Improve
                </p>
                <p className="text-sm text-foreground leading-relaxed">{result.improvement}</p>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default Interview;
