import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { Experience } from '@/lib/types';
import { Badge } from './Badge';

interface TimelineItemProps {
  experience: Experience;
  isLast?: boolean;
}

export function TimelineItem({ experience, isLast = false }: TimelineItemProps) {
  const isCurrent = experience.endDate === 'Present';

  return (
    <div className="relative grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 pb-10">
      {/* Left Date / Meta Column */}
      <div className="md:col-span-3 md:text-right pt-1">
        <div className="inline-flex md:flex md:flex-col md:items-end gap-2 md:gap-1">
          <span className="font-mono text-xs font-medium text-ink-900">
            {experience.startDate} — {experience.endDate}
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-ink-500">
            <MapPin size={12} />
            {experience.location}
          </span>
          <Badge
            variant={isCurrent ? 'primary' : 'default'}
            className="font-mono text-[10px] uppercase tracking-wider mt-1"
          >
            {experience.type}
          </Badge>
        </div>
      </div>

      {/* Center Timeline Rule + Right Card */}
      <div className="md:col-span-9 relative md:pl-8">
        {/* Vertical rail on desktop */}
        {!isLast && (
          <div
            aria-hidden
            className="hidden md:block absolute left-0 top-3 bottom-0 w-px bg-paper-border"
          />
        )}
        <div
          aria-hidden
          className={`hidden md:block absolute -left-[5px] top-2.5 h-2.5 w-2.5 rounded-full border-2 ${
            isCurrent
              ? 'bg-vermilion-600 border-vermilion-200'
              : 'bg-paper border-ink-400'
          }`}
        />

        <div className="bg-surface rounded-xl border border-paper-border p-6 hover:border-ink-900/25 transition-colors">
          <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
            <div>
              <h3 className="font-serif text-2xl font-medium text-ink-950 tracking-tight">
                {experience.company}
              </h3>
              <p className="text-sm font-medium text-vermilion-700 mt-0.5">
                {experience.role}
                {experience.product && (
                  <span className="text-ink-500 font-normal"> · {experience.product}</span>
                )}
              </p>
            </div>
            {experience.projectLink && (
              <Link
                href={experience.projectLink}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-paper-muted border border-paper-border text-xs font-mono text-ink-800 hover:border-ink-900/40 hover:text-vermilion-600 transition-colors"
              >
                Case Study
                <ArrowUpRight size={13} />
              </Link>
            )}
          </div>

          {experience.impact && (
            <div className="mt-3 mb-4 px-3.5 py-2 rounded-lg bg-paper border border-paper-border text-xs font-mono text-ink-800">
              {experience.impact}
            </div>
          )}

          <ul className="space-y-2.5 text-sm text-ink-700 leading-relaxed mb-5">
            {experience.description.map((bullet, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="text-vermilion-600 font-mono mt-0.5 text-xs">▸</span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          {experience.technologies && experience.technologies.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-4 border-t border-paper-border/80">
              {experience.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 rounded bg-paper-muted text-ink-700 font-mono text-[11px]"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
