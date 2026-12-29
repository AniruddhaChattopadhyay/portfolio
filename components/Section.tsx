import React from 'react';
import { cn } from '@/lib/utils';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export function Section({ children, className, id }: SectionProps) {
  return (
    <section id={id} className={cn('py-16 md:py-24', className)}>
      <div className="max-w-6xl mx-auto px-5 sm:px-8">{children}</div>
    </section>
  );
}

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  align?: 'left' | 'center';
  dark?: boolean;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  action,
  align = 'left',
  dark = false,
  className,
}: SectionHeaderProps) {
  if (align === 'center') {
    return (
      <div className={cn('text-center max-w-2xl mx-auto mb-12 md:mb-14', className)}>
        {eyebrow && (
          <p
            className={cn(
              'font-mono text-xs uppercase tracking-[0.18em] mb-3',
              dark ? 'text-vermilion-200' : 'text-vermilion-600'
            )}
          >
            {eyebrow}
          </p>
        )}
        <h2
          className={cn(
            'text-3xl md:text-4xl font-serif font-medium tracking-tight mb-3',
            dark ? 'text-white' : 'text-ink-950'
          )}
        >
          {title}
        </h2>
        {subtitle && (
          <p className={cn('text-base md:text-lg leading-relaxed', dark ? 'text-ink-300' : 'text-ink-600')}>
            {subtitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <div
      className={cn(
        'flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 mb-10 border-b',
        dark ? 'border-white/12' : 'border-paper-border',
        className
      )}
    >
      <div className="max-w-2xl">
        {eyebrow && (
          <p
            className={cn(
              'font-mono text-xs uppercase tracking-[0.18em] mb-2.5',
              dark ? 'text-vermilion-200' : 'text-vermilion-600'
            )}
          >
            {eyebrow}
          </p>
        )}
        <h2
          className={cn(
            'text-3xl md:text-4xl font-serif font-medium tracking-tight',
            dark ? 'text-white' : 'text-ink-950'
          )}
        >
          {title}
        </h2>
        {subtitle && (
          <p
            className={cn(
              'mt-2.5 text-base md:text-lg leading-relaxed',
              dark ? 'text-ink-300' : 'text-ink-600'
            )}
          >
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
