import { cn } from '../lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

const ResultCard = ({ result }) => {
  if (!result) return null;

  if (result.raw) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Analysis Result</CardTitle>
        </CardHeader>
        <CardContent>
          <pre className="whitespace-pre-wrap rounded-md bg-muted p-4 text-sm text-foreground">
            {result.raw}
          </pre>
        </CardContent>
      </Card>
    );
  }

  const score = result.score ?? 0;
  const scoreConfig =
    score >= 70
      ? { color: 'text-success', bg: 'bg-success/10 border-success/30', label: 'Good' }
      : score >= 50
      ? { color: 'text-warning', bg: 'bg-warning/10 border-warning/30', label: 'Average' }
      : { color: 'text-destructive', bg: 'bg-destructive/10 border-destructive/30', label: 'Needs Work' };

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <CardTitle className="text-xl">CV Analysis Result</CardTitle>
          <div
            className={cn(
              'flex items-center gap-2 rounded-full border px-5 py-2',
              scoreConfig.bg
            )}
          >
            <span className="text-sm font-medium text-muted-foreground">Score</span>
            <span className={cn('text-3xl font-bold leading-none', scoreConfig.color)}>
              {score}
            </span>
            <span className="text-sm text-muted-foreground">/100</span>
            <Badge
              variant={score >= 70 ? 'success' : score >= 50 ? 'warning' : 'destructive'}
              className="ml-1"
            >
              {scoreConfig.label}
            </Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Strengths */}
        <div>
          <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            <span className="text-base">✅</span> Strengths
          </h4>
          <div className="flex flex-wrap gap-2">
            {result.strengths?.map((s, i) => (
              <Badge key={i} variant="success">
                {s}
              </Badge>
            ))}
          </div>
        </div>

        {/* Weaknesses */}
        <div>
          <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            <span className="text-base">❌</span> Weaknesses
          </h4>
          <div className="flex flex-wrap gap-2">
            {result.weaknesses?.map((w, i) => (
              <Badge key={i} variant="destructive">
                {w}
              </Badge>
            ))}
          </div>
        </div>

        {/* Improvements */}
        <div>
          <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            <span className="text-base">🚀</span> Improvements
          </h4>
          <ul className="space-y-2.5">
            {result.improvements?.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-foreground">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                  {i + 1}
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Recommended Roles */}
        <div>
          <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            <span className="text-base">🎯</span> Recommended Roles
          </h4>
          <div className="flex flex-wrap gap-2">
            {result.recommended_roles?.map((r, i) => (
              <Badge key={i} variant="secondary">
                {r}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ResultCard;
