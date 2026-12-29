import React from 'react';
import { cn } from '@/lib/utils';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  meta?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  meta,
  children,
  className,
}: PageHeaderProps) {
  return (
    <section
      className={cn(
        'bg-paper bg-editorial-grid border-b border-paper-border py-14 md:py-20',
        className
      )}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-vermilion-600 mb-3">
            {eyebrow}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-[-0.02em] text-ink-950 leading-[1.08] mb-4">
            {title}
          </h1>
          {subtitle && (
            <p className="text-base sm:text-lg text-ink-600 leading-relaxed">{subtitle}</p>
          )}
          {meta && <div className="mt-5">{meta}</div>}
          {children && <div className="mt-6">{children}</div>}
        </div>
      </div>
    </section>
  );
}
