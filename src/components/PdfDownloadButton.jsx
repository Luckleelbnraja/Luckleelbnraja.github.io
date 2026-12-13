import React, { useState } from 'react';
import { AlertCircle, Check, Download } from 'lucide-react';

export default function PdfDownloadButton({
  url,
  filename,
  label,
  downloadedLabel = 'PDF Downloaded',
  checkingLabel = 'Checking PDF...',
  missingPrefix = 'PDF file is not available at',
  missingSuffix = 'Place the document inside public/assets/docs/ to enable downloads.',
  variant = 'primary',
}) {
  const [status, setStatus] = useState('idle');

  const handleDownload = async (event) => {
    event.preventDefault();
    if (status === 'checking') return;

    setStatus('checking');
    try {
      const response = await fetch(url, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';

      if (!response.ok || contentType.includes('text/html')) {
        setStatus('missing');
        return;
      }

      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setStatus('downloaded');
      window.setTimeout(() => setStatus('idle'), 2800);
    } catch {
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setStatus('idle');
    }
  };

  const buttonClasses =
    variant === 'primary'
      ? 'border-accent/45 bg-accent-soft text-primary hover:border-accent/70 hover:bg-accent/20'
      : 'border-white/12 bg-surface text-primary hover:border-white/25 hover:bg-surface-hover';

  return (
    <div className="flex flex-col items-start gap-2 sm:items-end">
      <a
        href={url}
        download={filename}
        onClick={handleDownload}
        className={`inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border px-4 text-sm font-medium transition-colors ${buttonClasses}`}
      >
        {status === 'downloaded' ? (
          <>
            <Check className="h-4 w-4 text-emerald-300" />
            <span>{downloadedLabel}</span>
          </>
        ) : (
          <>
            <Download className="h-4 w-4 text-accent" />
            <span>{status === 'checking' ? checkingLabel : label}</span>
          </>
        )}
      </a>

      {status === 'missing' && (
        <div
          role="status"
          className="inline-flex max-w-xs items-start gap-2 rounded-lg border border-amber-400/25 bg-amber-400/10 px-3 py-2 text-xs text-amber-200"
        >
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <span>
            {missingPrefix} <code className="font-mono">{url}</code>. {missingSuffix}
          </span>
        </div>
      )}
    </div>
  );
}
