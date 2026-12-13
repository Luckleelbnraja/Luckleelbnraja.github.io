import React, { useState } from 'react';
import { ImageOff, User } from 'lucide-react';

export default function SmartImage({
  src,
  alt,
  className = '',
  fallbackVariant = 'project',
  fallbackTitle = 'Luck Lee Lumban Raja',
  fallbackSubtitle = 'Visual preview unavailable',
  loading = 'lazy',
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    if (fallbackVariant === 'hero') {
      return (
        <div
          className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#141B29] via-[#0F1623] to-[#0B0F17] p-8 text-center ${className}`}
          role="img"
          aria-label={alt}
        >
          <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-accent">
            <User className="h-9 w-9 stroke-[1.6]" />
          </div>
          <p className="text-lg font-semibold tracking-tight text-primary">{fallbackTitle}</p>
          <p className="mt-1 font-mono text-xs text-secondary">{fallbackSubtitle}</p>
          <p className="mt-4 max-w-[220px] text-[11px] leading-relaxed text-muted">
            Tambahkan foto ke <code className="font-mono text-secondary">public/assets/images/</code> untuk menampilkan potret.
          </p>
        </div>
      );
    }

    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#161F30] to-[#0D131F] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-secondary">
          <ImageOff className="h-5 w-5" />
        </div>
        <p className="text-sm font-medium text-primary">{fallbackTitle}</p>
        <p className="mt-1 font-mono text-[11px] text-muted">{fallbackSubtitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
