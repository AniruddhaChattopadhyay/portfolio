import React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'accent' | 'secondary' | 'outline' | 'outline-light' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vermilion-600 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer';

  const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
    primary:
      'bg-ink-950 text-paper hover:bg-ink-800 shadow-xs hover:shadow-sm',
    accent:
      'bg-vermilion-600 text-white hover:bg-vermilion-700 shadow-xs hover:shadow-sm',
    secondary:
      'bg-paper-muted text-ink-900 border border-paper-border hover:bg-paper-subtle',
    outline:
      'border border-ink-900/20 text-ink-900 bg-transparent hover:border-ink-900 hover:bg-ink-900/[0.04]',
    'outline-light':
      'border border-white/25 text-white bg-white/[0.04] hover:bg-white hover:text-ink-950 hover:border-white',
    ghost:
      'text-ink-700 hover:bg-paper-muted hover:text-ink-950',
  };

  const sizes: Record<NonNullable<ButtonProps['size']>, string> = {
    sm: 'px-3.5 py-1.5 text-sm gap-1.5',
    md: 'px-4.5 py-2.5 text-sm gap-2',
    lg: 'px-6 py-3 text-base gap-2',
  };

  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}
