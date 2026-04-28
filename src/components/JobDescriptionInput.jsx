import { useState } from 'react';
import { Loader2, Target } from 'lucide-react';
import axios from 'axios';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';

const JobDescriptionInput = ({ cvText, setMatchResult }) => {
  const [jobDesc, setJobDesc] = useState('');
  const [isMatching, setIsMatching] = useState(false);
  const [error, setError] = useState('');

  const handleMatch = async () => {
    if (!cvText?.trim() || !jobDesc.trim()) return;
    setIsMatching(true);
    setError('');
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/ai/match`, {
        cvText,
        jobDescription: jobDesc,
      });
      setMatchResult(res.data);
    } catch {
      setError('Failed to match CV. Please try again.');
    } finally {
      setIsMatching(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Target className="h-5 w-5 text-primary" />
          Job Description Match
        </CardTitle>
        <CardDescription>
          Paste a job description to see how well your CV matches
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea
          value={jobDesc}
          onChange={(e) => setJobDesc(e.target.value)}
          placeholder="Paste the job description here..."
          className="min-h-[140px] resize-y text-sm"
        />
        {error && (
          <p className="flex items-center gap-1.5 text-sm text-destructive">
            <span>⚠️</span> {error}
          </p>
        )}
        <Button
          onClick={handleMatch}
          disabled={!cvText?.trim() || !jobDesc.trim() || isMatching}
          className="w-full"
        >
          {isMatching ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Matching...
            </>
          ) : (
            '🎯 Match to Job'
          )}
        </Button>
        {!cvText?.trim() && (
          <p className="text-center text-xs text-muted-foreground">
            Upload your CV first to enable matching
          </p>
        )}
      </CardContent>
    </Card>
  );
};

export default JobDescriptionInput;
