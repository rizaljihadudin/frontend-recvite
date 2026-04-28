import { useState } from 'react';
import { Columns2, FileText } from 'lucide-react';
import { cn } from '../lib/utils';

const Panel = ({ label, labelClass, headerClass, content }) => (
  <div className={cn('flex flex-col overflow-hidden rounded-xl border bg-card shadow-sm', labelClass)}>
    <div className={cn('shrink-0 border-b px-4 py-2.5', headerClass)}>
      <p className="text-xs font-semibold uppercase tracking-wider">{label}</p>
    </div>
    <div className="flex-1 overflow-y-auto p-4" style={{ maxHeight: '520px' }}>
      <pre className="whitespace-pre-wrap font-mono text-sm text-foreground leading-relaxed">
        {content}
      </pre>
    </div>
  </div>
);

const CVComparison = ({ original, improved }) => {
  const [mode, setMode] = useState('improved');

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl font-semibold text-foreground">✨ Improved CV</h2>
        <div className="flex overflow-hidden rounded-lg border border-border">
          <button
            onClick={() => setMode('improved')}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium transition-colors',
              mode === 'improved'
                ? 'bg-primary text-primary-foreground'
                : 'bg-background text-muted-foreground hover:bg-muted'
            )}
          >
            <FileText className="h-3.5 w-3.5" />
            Improved
          </button>
          <button
            onClick={() => setMode('compare')}
            className={cn(
              'flex items-center gap-1.5 border-l border-border px-3 py-1.5 text-sm font-medium transition-colors',
              mode === 'compare'
                ? 'bg-primary text-primary-foreground'
                : 'bg-background text-muted-foreground hover:bg-muted'
            )}
          >
            <Columns2 className="h-3.5 w-3.5" />
            Compare
          </button>
        </div>
      </div>

      {mode === 'improved' ? (
        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
          <div className="border-b border-primary/20 bg-primary/5 px-4 py-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">✨ Improved</p>
          </div>
          <div className="overflow-y-auto p-4" style={{ maxHeight: '520px' }}>
            <pre className="whitespace-pre-wrap font-mono text-sm text-foreground leading-relaxed">
              {improved}
            </pre>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Panel
            label="📄 Original"
            labelClass="border-border"
            headerClass="border-border bg-muted/40 text-muted-foreground"
            content={original}
          />
          <Panel
            label="✨ Improved"
            labelClass="border-primary/30"
            headerClass="border-primary/20 bg-primary/5 text-primary"
            content={improved}
          />
        </div>
      )}
    </div>
  );
};

export default CVComparison;
