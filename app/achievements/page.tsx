'use client';

import React, { useState } from 'react';
import { PageHeader } from '@/components/PageHeader';
import { Section } from '@/components/Section';
import { AwardCard } from '@/components/AwardCard';
import { awards } from '@/lib/data';
import { Award as AwardType } from '@/lib/types';
import { cn } from '@/lib/utils';

type CategoryFilter = 'all' | AwardType['category'];

const categories: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All Honors' },
  { id: 'international', label: 'International' },
  { id: 'national', label: 'National' },
  { id: 'industry', label: 'Industry' },
  { id: 'academic', label: 'Academic' },
];

export default function AchievementsPage() {
  const [active, setActive] = useState<CategoryFilter>('all');

  const filtered = active === 'all' ? awards : awards.filter((a) => a.category === active);

  return (
    <>
      <PageHeader
        eyebrow="Recognition & Competitions"
        title="Hackathon wins, thesis honors & industry awards"
        subtitle="First prizes across international San Francisco AI hackathons, national competitions, IIT Kharagpur’s Best M.Tech Thesis Award (cohort of 1,200), and AB InBev’s Pint Award."
      >
        <div className="grid grid-cols-3 gap-4 max-w-xl">
          <div className="rounded-xl border border-paper-border bg-surface px-4 py-3">
            <div className="font-serif text-2xl font-semibold text-ink-950">6+</div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-ink-500">
              1st-Place Wins
            </div>
          </div>
          <div className="rounded-xl border border-paper-border bg-surface px-4 py-3">
            <div className="font-serif text-2xl font-semibold text-ink-950">1 / 1,200</div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-ink-500">
              Best M.Tech Thesis
            </div>
          </div>
          <div className="rounded-xl border border-paper-border bg-surface px-4 py-3">
            <div className="font-serif text-2xl font-semibold text-ink-950">AIR 8</div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-ink-500">
              ISC National Rank
            </div>
          </div>
        </div>
      </PageHeader>

      <div className="bg-paper-muted/60 border-b border-paper-border py-5">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-wrap items-center gap-2">
          {categories.map((cat) => {
            const count =
              cat.id === 'all'
                ? awards.length
                : awards.filter((a) => a.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActive(cat.id)}
                className={cn(
                  'px-3.5 py-1.5 rounded-lg font-mono text-xs transition-colors cursor-pointer border',
                  active === cat.id
                    ? 'bg-ink-950 text-paper border-ink-950'
                    : 'bg-surface text-ink-700 border-paper-border hover:border-ink-900/35'
                )}
              >
                {cat.label} ({count})
              </button>
            );
          })}
        </div>
      </div>

      <Section className="bg-paper border-b border-paper-border">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((award) => (
            <AwardCard key={award.id} award={award} />
          ))}
        </div>
      </Section>

      {/* Additional Mentions */}
      <Section className="bg-paper-muted/50">
        <div className="max-w-4xl mx-auto rounded-2xl border border-paper-border bg-surface p-6 sm:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-vermilion-600 mb-2">
            Additional Finals
          </p>
          <h2 className="font-serif text-2xl font-medium text-ink-950 mb-4">
            Other National Finals &amp; Recognitions
          </h2>
          <ul className="space-y-2.5 text-sm text-ink-700">
            <li className="flex items-start gap-2.5">
              <span className="text-vermilion-600 font-mono text-xs mt-0.5">▸</span>
              <span>
                Finalist among <strong>1,400+ teams</strong> at the NEC AI for Transportation
                Hackathon (2021).
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-vermilion-600 font-mono text-xs mt-0.5">▸</span>
              <span>
                Runner-up at <strong>Smart India Hackathon</strong> (2020) and finalist across 5+
                national AI hackathons focused on social good and automation.
              </span>
            </li>
          </ul>
        </div>
      </Section>
    </>
  );
}
