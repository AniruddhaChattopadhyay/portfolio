import React from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink, Image as ImageIcon, Trophy } from 'lucide-react';
import { Award } from '@/lib/types';
import { Badge } from './Badge';

interface AwardCardProps {
  award: Award;
}

const categoryVariant: Record<Award['category'], 'primary' | 'teal' | 'ink' | 'default'> = {
  international: 'primary',
  national: 'teal',
  industry: 'ink',
  academic: 'default',
};

export function AwardCard({ award }: AwardCardProps) {
  const hasDetail = Boolean(award.longDescription || (award.images && award.images.length > 0));
  const hasImages = Boolean(award.images && award.images.length > 0);

  return (
    <article className="group bg-surface rounded-xl border border-paper-border p-6 flex flex-col h-full transition-all duration-200 hover:border-ink-900/30 hover:shadow-[0_12px_30px_-16px_rgba(14,16,20,0.18)]">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-vermilion-50 text-vermilion-600 border border-vermilion-100">
            <Trophy size={16} />
          </span>
          <Badge variant={categoryVariant[award.category]} className="font-mono text-[11px] capitalize">
            {award.category}
          </Badge>
        </div>
        <span className="font-mono text-xs text-ink-500">{award.date}</span>
      </div>

      <h3 className="font-serif text-xl font-medium text-ink-950 tracking-tight mb-1 group-hover:text-vermilion-600 transition-colors">
        {hasDetail ? <Link href={`/achievements/${award.id}`}>{award.title}</Link> : award.title}
      </h3>
      <p className="text-xs font-mono text-ink-500 mb-3">{award.organization}</p>

      <p className="text-sm text-ink-600 leading-relaxed mb-5 flex-1">{award.description}</p>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-paper-border">
        <div className="flex items-center gap-3">
          {hasDetail && (
            <Link
              href={`/achievements/${award.id}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-950 hover:text-vermilion-600 transition-colors"
            >
              <span>Read story</span>
              <ArrowRight size={14} />
            </Link>
          )}
          {hasImages && (
            <span className="inline-flex items-center gap-1 text-xs font-mono text-ink-500">
              <ImageIcon size={13} />
              {award.images!.length} {award.images!.length === 1 ? 'photo' : 'photos'}
            </span>
          )}
        </div>

        {award.link && (
          <a
            href={award.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-mono text-ink-600 hover:text-vermilion-600 transition-colors"
          >
            <span>Source</span>
            <ExternalLink size={12} />
          </a>
        )}
      </div>
    </article>
  );
}
