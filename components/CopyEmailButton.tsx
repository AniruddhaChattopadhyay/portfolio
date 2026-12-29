'use client';

import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CopyEmailButtonProps {
  email: string;
  variant?: 'light' | 'dark';
  className?: string;
}

export function CopyEmailButton({
  email,
  variant = 'dark',
  className,
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn(
        'inline-flex items-center gap-2 px-4 py-2.5 rounded-lg font-mono text-xs sm:text-sm transition-colors cursor-pointer border',
        variant === 'dark'
          ? 'border-white/20 bg-white/[0.06] text-paper hover:bg-white/12'
          : 'border-paper-border bg-paper-muted text-ink-900 hover:border-ink-900/35',
        className
      )}
    >
      {copied ? (
        <>
          <Check size={15} className="text-emerald-400" />
          <span>Copied {email}</span>
        </>
      ) : (
        <>
          <Copy size={15} className="opacity-75" />
          <span>{email}</span>
        </>
      )}
    </button>
  );
}
