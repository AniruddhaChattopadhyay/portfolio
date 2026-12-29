'use client';

import React, { useState } from 'react';
import {
  Award,
  Check,
  ChevronDown,
  Code2,
  Copy,
  ExternalLink,
  FileText,
  Globe,
} from 'lucide-react';
import { Publication } from '@/lib/types';
import { Badge } from './Badge';
import { cn } from '@/lib/utils';

interface PublicationCardProps {
  publication: Publication;
  index?: number;
  defaultExpanded?: boolean;
}

export function PublicationCard({
  publication,
  defaultExpanded = false,
}: PublicationCardProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const [copiedBibtex, setCopiedBibtex] = useState(false);

  const handleCopyBibtex = async () => {
    if (!publication.bibtex) return;
    try {
      await navigator.clipboard.writeText(publication.bibtex);
      setCopiedBibtex(true);
      setTimeout(() => setCopiedBibtex(false), 2000);
    } catch {
      // Fallback ignored gracefully
    }
  };

  const venueBadgeVariant =
    publication.type === 'journal'
      ? 'primary'
      : publication.type === 'conference'
        ? 'teal'
        : 'default';

  return (
    <article className="bg-surface rounded-xl border border-paper-border p-6 transition-all duration-200 hover:border-ink-900/25">
      {/* Top Meta Row */}
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <Badge variant={venueBadgeVariant} className="font-mono text-[11px]">
          {publication.venueShort}
        </Badge>
        <span className="font-mono text-xs text-ink-500">
          {publication.month ? `${publication.month} ${publication.year}` : publication.year}
        </span>
        {publication.firstAuthor && (
          <Badge variant="ink" className="font-mono text-[10px] uppercase tracking-wider">
            First Author
          </Badge>
        )}
      </div>

      {/* Title */}
      <h3 className="font-serif text-xl sm:text-2xl font-medium text-ink-950 leading-snug tracking-tight mb-2.5">
        {publication.title}
      </h3>

      {/* Authors with self highlighted */}
      <p className="text-sm text-ink-600 leading-relaxed mb-2">
        {publication.authors.map((author, i) => {
          const isSelf = author.toLowerCase().includes('chattopadhyay');
          return (
            <React.Fragment key={`${author}-${i}`}>
              <span className={isSelf ? 'font-semibold text-ink-950 underline decoration-vermilion-500/50 underline-offset-3' : undefined}>
                {author}
              </span>
              {i < publication.authors.length - 1 ? ', ' : ''}
            </React.Fragment>
          );
        })}
      </p>

      {/* Full Venue */}
      <p className="text-sm italic text-ink-600 mb-4">{publication.venue}</p>

      {/* Award callout */}
      {publication.award && (
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-50/80 border border-amber-200/80 text-xs font-medium text-amber-950 mb-4">
          <Award size={14} className="text-amber-700 shrink-0" />
          <span>{publication.award}</span>
        </div>
      )}

      {/* Expandable Abstract & Findings */}
      {expanded && (
        <div className="mt-2 mb-5 pt-4 border-t border-paper-border space-y-4">
          <p className="text-sm sm:text-[15px] text-ink-700 leading-relaxed">
            {publication.abstract}
          </p>
          {publication.keyResults && publication.keyResults.length > 0 && (
            <div className="rounded-lg bg-paper p-4 border border-paper-border">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-500 mb-2.5">
                Key Empirical Findings
              </p>
              <ul className="space-y-1.5">
                {publication.keyResults.map((res, idx) => (
                  <li key={idx} className="text-sm text-ink-800 flex items-start gap-2">
                    <span className="text-vermilion-600 font-mono mt-0.5">→</span>
                    <span>{res}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-paper-border/80">
        <div className="flex flex-wrap items-center gap-2">
          {publication.links?.doi && (
            <a
              href={publication.links.doi}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-ink-950 text-paper text-xs font-medium hover:bg-vermilion-600 transition-colors"
            >
              <FileText size={13} />
              DOI / Journal
              <ExternalLink size={11} />
            </a>
          )}
          {publication.links?.arxiv && (
            <a
              href={publication.links.arxiv}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-paper-muted border border-paper-border text-ink-900 text-xs font-medium hover:border-ink-900/40 transition-colors"
            >
              <FileText size={13} />
              arXiv
              <ExternalLink size={11} />
            </a>
          )}
          {publication.links?.paper && !publication.links?.doi && (
            <a
              href={publication.links.paper}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-ink-950 text-paper text-xs font-medium hover:bg-vermilion-600 transition-colors"
            >
              <FileText size={13} />
              Paper
              <ExternalLink size={11} />
            </a>
          )}
          {publication.links?.code && (
            <a
              href={publication.links.code}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-paper-muted border border-paper-border text-ink-900 text-xs font-medium hover:border-ink-900/40 transition-colors"
            >
              <Code2 size={13} />
              Code
            </a>
          )}
          {publication.links?.live && (
            <a
              href={publication.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-teal-50 border border-teal-100 text-teal-700 text-xs font-medium hover:bg-teal-100/70 transition-colors"
            >
              <Globe size={13} />
              Live System
            </a>
          )}
          {publication.bibtex && (
            <button
              type="button"
              onClick={handleCopyBibtex}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-paper-border text-ink-700 text-xs font-mono hover:bg-paper-muted hover:text-ink-950 transition-colors cursor-pointer"
            >
              {copiedBibtex ? (
                <>
                  <Check size={13} className="text-teal-600" />
                  <span className="text-teal-700">Copied BibTeX</span>
                </>
              ) : (
                <>
                  <Copy size={13} />
                  <span>BibTeX</span>
                </>
              )}
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-wider text-ink-600 hover:text-vermilion-600 transition-colors cursor-pointer"
        >
          <span>{expanded ? 'Hide details' : 'Abstract & findings'}</span>
          <ChevronDown
            size={14}
            className={cn('transition-transform duration-150', expanded && 'rotate-180')}
          />
        </button>
      </div>
    </article>
  );
}
