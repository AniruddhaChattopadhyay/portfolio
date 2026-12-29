'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { Section } from '@/components/Section';
import { TimelineItem } from '@/components/Timeline';
import { Button } from '@/components/Button';
import { experiences } from '@/lib/data';
import { cn } from '@/lib/utils';

type ExpFilter = 'all' | 'core' | 'volunteer' | 'internship';

const filters: { id: ExpFilter; label: string }[] = [
  { id: 'all', label: 'All Roles' },
  { id: 'core', label: 'Full-Time & Contract' },
  { id: 'volunteer', label: 'Volunteer & NGO' },
  { id: 'internship', label: 'Internships' },
];

export default function ExperiencePage() {
  const [active, setActive] = useState<ExpFilter>('all');

  const filtered = experiences.filter((exp) => {
    if (active === 'all') return true;
    if (active === 'core') return exp.type === 'Full Time' || exp.type === 'Contract';
    if (active === 'volunteer') return exp.type === 'Volunteer';
    return exp.type === 'Internship';
  });

  return (
    <>
      <PageHeader
        eyebrow="Career Ledger"
        title="Professional Experience"
        subtitle="From enterprise commercial ML at AB InBev and LLM evaluation SDKs at Maxim AI to architecting multi-tenant production AI systems at PVX Partners (Delta) and Mosaiq AI (KonversAI)."
      />

      <div className="bg-paper-muted/60 border-b border-paper-border py-5">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-wrap items-center gap-2">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setActive(f.id)}
              className={cn(
                'px-3.5 py-1.5 rounded-lg font-mono text-xs transition-colors cursor-pointer border',
                active === f.id
                  ? 'bg-ink-950 text-paper border-ink-950'
                  : 'bg-surface text-ink-700 border-paper-border hover:border-ink-900/35'
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <Section className="bg-paper">
        <div className="max-w-5xl mx-auto">
          {filtered.map((exp, idx) => (
            <TimelineItem
              key={exp.id}
              experience={exp}
              isLast={idx === filtered.length - 1}
            />
          ))}
        </div>
      </Section>

      <Section className="bg-paper-muted/60 border-t border-paper-border">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-serif text-3xl font-medium text-ink-950 mb-3">
            Interested in working together?
          </h2>
          <p className="text-base text-ink-600 mb-6">
            Open to research collaborations, AI systems architecture consulting, and ambitious
            engineering challenges.
          </p>
          <Link href="/contact">
            <Button variant="primary" size="lg">
              Get in Touch
              <ArrowRight size={16} />
            </Button>
          </Link>
        </div>
      </Section>
    </>
  );
}
