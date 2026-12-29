import React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?:
    | 'default'
    | 'primary'
    | 'secondary'
    | 'success'
    | 'warning'
    | 'ink'
    | 'teal'
    | 'outline';
  className?: string;
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  const variants: Record<NonNullable<BadgeProps['variant']>, string> = {
    default: 'bg-paper-muted text-ink-700 border border-paper-border',
    primary: 'bg-vermilion-50 text-vermilion-700 border border-vermilion-200',
    secondary: 'bg-paper-muted text-ink-800 border border-paper-border',
    success: 'bg-teal-50 text-teal-700 border border-teal-100',
    teal: 'bg-teal-50 text-teal-700 border border-teal-100',
    warning: 'bg-amber-50 text-amber-900 border border-amber-200',
    ink: 'bg-ink-900 text-paper border border-ink-800',
    outline: 'bg-transparent text-ink-700 border border-paper-border',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium tracking-tight',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
