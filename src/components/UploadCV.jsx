import { useState, useRef } from 'react';
import { Upload, FileText, X, Loader2, FileType2 } from 'lucide-react';
import axios from 'axios';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Badge } from './ui/badge';
import { cn } from '../lib/utils';

const ACCEPTED_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/msword',
];

const formatFileSize = (bytes) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const isAcceptedFile = (file) =>
  ACCEPTED_TYPES.includes(file.type) ||
  file.name.endsWith('.pdf') ||
  file.name.endsWith('.docx') ||
  file.name.endsWith('.doc');

const UploadCV = ({ setResult, setImproved, text, setText }) => {
  const [file, setFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isImproving, setIsImproving] = useState(false);
  const [error, setError] = useState('');
  const [isImageBased, setIsImageBased] = useState(false);
  const fileInputRef = useRef(null);
  const textareaRef = useRef(null);

  const handleFile = async (selectedFile) => {
    if (!selectedFile) return;

    if (!isAcceptedFile(selectedFile)) {
      setError('Unsupported format. Please upload a PDF or Word file (.pdf, .docx, .doc)');
      return;
    }

    setError('');
    setIsImageBased(false);
    setFile(selectedFile);
    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append('file', selectedFile);
      console.log('url', `${import.meta.env.VITE_API_URL}/api/ai/upload`);
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/ai/upload`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setText(res.data.text);
    } catch (err) {
      const data = err.response?.data;
      console.log('gagal bg', err);
      if (data?.error === 'image_based') {
        setIsImageBased(true);
        setError(data.message);
        setTimeout(() => textareaRef.current?.focus(), 100);
      } else {
        setError(data?.message || data?.error || 'Failed to extract text from file. Please try again.');
        setFile(null);
        console.log('gagal bg', err);
      }
    } finally {
      setIsUploading(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    console.log('masuk sini bg')
    handleFile(e.dataTransfer.files[0]);
  };

  const removeFile = (e) => {
    e.stopPropagation();
    setFile(null);
    setText('');
    setError('');
    setIsImageBased(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleAnalyze = async () => {
    if (!text.trim()) return;
    setIsAnalyzing(true);
    setError('');
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/ai/analyze`, { cvText: text });
      setResult(res.data);
    } catch {
      setError('Failed to analyze CV. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleImprove = async () => {
    if (!text.trim()) return;
    setIsImproving(true);
    setError('');
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/ai/improve`, { cvText: text });
      setImproved(res.data.result);
    } catch {
      setError('Failed to improve CV. Please try again.');
    } finally {
      setIsImproving(false);
    }
  };

  return (
    <Card id="upload" className="w-full">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Upload Your CV</CardTitle>
        <CardDescription>
          Upload your CV as PDF or Word document, or paste the text directly below
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Drop Zone */}
        <div
          onClick={() => !isUploading && fileInputRef.current?.click()}
          onDrop={handleDrop}
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          className={cn(
            'relative rounded-xl border-2 border-dashed p-8 transition-all duration-200',
            isDragging
              ? 'border-primary bg-secondary scale-[1.005] cursor-copy'
              : file
              ? 'border-success/40 bg-success/5 cursor-default'
              : 'border-border hover:border-primary/60 hover:bg-muted/40 cursor-pointer',
          )}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={(e) => handleFile(e.target.files[0])}
            className="hidden"
          />

          {isUploading ? (
            <div className="flex flex-col items-center gap-3 text-center">
              <Loader2 className="h-10 w-10 animate-spin text-primary" />
              <p className="text-sm font-medium text-foreground">Extracting text from your CV...</p>
            </div>
          ) : file ? (
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <FileType2 className="h-6 w-6 text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-medium text-foreground">{file.name}</p>
                  <p className="text-sm text-muted-foreground">{formatFileSize(file.size)}</p>
                </div>
                <Badge variant="success" className="shrink-0">Extracted</Badge>
              </div>
              <button
                onClick={removeFile}
                className="shrink-0 rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                <Upload className="h-8 w-8 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground">
                  Drop your file here, or{' '}
                  <span className="text-primary underline underline-offset-2">browse</span>
                </p>
                <p className="mt-1 text-sm text-muted-foreground">PDF, DOC, DOCX up to 10MB</p>
              </div>
              <div className="flex gap-2">
                <Badge variant="outline">PDF</Badge>
                <Badge variant="outline">DOCX</Badge>
                <Badge variant="outline">DOC</Badge>
              </div>
            </div>
          )}
        </div>

        {error && (
          <p className={cn(
            'flex items-start gap-1.5 rounded-md p-3 text-sm',
            isImageBased
              ? 'bg-warning/10 text-foreground border border-warning/30'
              : 'text-destructive'
          )}>
            <span className="mt-0.5 shrink-0">{isImageBased ? '🖼️' : '⚠️'}</span>
            {error}
          </p>
        )}

        {/* CV Content Textarea */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-medium text-foreground">
            <FileText className="h-4 w-4 text-primary" />
            CV Content
          </label>
          <Textarea
            ref={textareaRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Your CV content will appear here after upload, or you can type / paste directly..."
            className="min-h-[220px] resize-y font-mono text-sm leading-relaxed"
          />
          {text && (
            <p className="text-xs text-muted-foreground">
              {text.length.toLocaleString()} characters ·{' '}
              {text.split(/\s+/).filter(Boolean).length.toLocaleString()} words
            </p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3 pt-1">
          <Button
            onClick={handleAnalyze}
            disabled={!text.trim() || isAnalyzing || isImproving}
            className="flex-1 sm:flex-none"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              '🔍 Analyze CV'
            )}
          </Button>
          <Button
            variant="outline"
            onClick={handleImprove}
            disabled={!text.trim() || isImproving || isAnalyzing}
            className="flex-1 sm:flex-none border-primary text-primary hover:bg-primary hover:text-white"
          >
            {isImproving ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Improving...
              </>
            ) : (
              '✨ Improve CV'
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default UploadCV;
