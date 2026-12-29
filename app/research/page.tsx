'use client';

import React, { useState } from 'react';
import { ArrowUpRight, FlaskConical, GraduationCap } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { Section, SectionHeader } from '@/components/Section';
import { PublicationCard } from '@/components/PublicationCard';
import { Badge } from '@/components/Badge';
import {
  ongoingResearch,
  profile,
  publications,
  researchThemes,
} from '@/lib/data';
import { cn } from '@/lib/utils';

type FilterType = 'all' | 'journal' | 'conference' | 'preprint' | 'first-author';

const filters: { id: FilterType; label: string }[] = [
  { id: 'all', label: 'All Publications' },
  { id: 'first-author', label: 'First Author' },
  { id: 'journal', label: 'Journal' },
  { id: 'conference', label: 'Conference' },
  { id: 'preprint', label: 'Preprints' },
];

export default function ResearchPage() {
  const [filter, setFilter] = useState<FilterType>('all');

  const filteredPublications = publications.filter((pub) => {
    if (filter === 'all') return true;
    if (filter === 'first-author') return Boolean(pub.firstAuthor);
    return pub.type === filter;
  });

  return (
    <>
      <PageHeader
        eyebrow="Research Monograph"
        title="Neurosymbolic AI, robust agents & verifiable reasoning"
        subtitle="Investigating how symbolic structures — schemas, knowledge graphs, deterministic verifiers, and natural-language critiques — make language-model systems reliable under real-world drift and interventions."
      >
        {/* Google Scholar Summary Bar */}
        <div className="rounded-xl border border-paper-border bg-surface p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6">
            <div>
              <div className="font-serif text-2xl font-semibold text-ink-950">
                {profile.scholarStats.publications}
              </div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-ink-500">
                Works (2020–2026)
              </div>
            </div>
            <div className="h-8 w-px bg-paper-border hidden sm:block" />
            <div>
              <div className="font-serif text-2xl font-semibold text-ink-950">
                {profile.scholarStats.citations}
              </div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-ink-500">
                Citations
              </div>
            </div>
            <div className="h-8 w-px bg-paper-border hidden sm:block" />
            <div>
              <div className="font-serif text-2xl font-semibold text-ink-950">
                {profile.scholarStats.hIndex}
              </div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-ink-500">
                h-index
              </div>
            </div>
          </div>

          <a
            href={profile.links.scholar}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-ink-950 text-paper text-xs font-mono uppercase tracking-wider hover:bg-vermilion-600 transition-colors self-start sm:self-auto"
          >
            <GraduationCap size={15} />
            <span>Google Scholar Profile</span>
            <ArrowUpRight size={14} />
          </a>
        </div>
      </PageHeader>

      {/* Filter Bar */}
      <div className="bg-paper-muted/60 border-b border-paper-border py-5">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-wrap items-center gap-2">
          {filters.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={cn(
                  'px-3.5 py-1.5 rounded-lg font-mono text-xs transition-colors cursor-pointer border',
                  active
                    ? 'bg-ink-950 text-paper border-ink-950'
                    : 'bg-surface text-ink-700 border-paper-border hover:border-ink-900/35'
                )}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Publications List */}
      <Section className="bg-paper border-b border-paper-border">
        <SectionHeader
          eyebrow="01 / Publications"
          title="Published Papers & Preprints"
          subtitle="Click any entry to expand empirical findings or copy a ready-to-use BibTeX citation."
        />
        <div className="space-y-5">
          {filteredPublications.map((pub, idx) => (
            <PublicationCard
              key={pub.id}
              publication={pub}
              index={idx}
              defaultExpanded={idx < 2}
            />
          ))}
        </div>
      </Section>

      {/* Ongoing Research */}
      <Section id="ongoing" className="bg-paper-muted/50 border-b border-paper-border">
        <SectionHeader
          eyebrow="02 / In Progress"
          title="Active Research Threads"
          subtitle="Ongoing collaborations with Prof. Kaushik Roy (University of Alabama) and independent systems investigations."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ongoingResearch.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-paper-border bg-surface p-6 flex flex-col"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-teal-700 bg-teal-50 border border-teal-100 px-2.5 py-0.5 rounded-md">
                  <FlaskConical size={12} />
                  Ongoing
                </span>
                <span className="font-mono text-xs text-ink-500">{item.period}</span>
              </div>
              <h3 className="font-serif text-2xl font-medium text-ink-950 leading-snug mb-2">
                {item.title}
              </h3>
              <p className="text-xs font-mono text-ink-500 mb-3">{item.collaborators}</p>
              <p className="text-sm text-ink-600 leading-relaxed mb-5 flex-1">{item.summary}</p>
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-paper-border">
                {item.tags.map((tag) => (
                  <Badge key={tag} variant="default" className="font-mono text-[11px]">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Research Agenda / Pillars */}
      <Section className="bg-paper">
        <SectionHeader
          eyebrow="03 / Research Agenda"
          title="Four questions driving my work"
          subtitle="Every research project starts from a concrete failure mode encountered in deployed AI systems."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {researchThemes.map((theme) => (
            <div
              key={theme.index}
              className="rounded-xl border border-paper-border bg-surface p-6"
            >
              <p className="font-mono text-xs text-vermilion-600 mb-2">{theme.index} /</p>
              <h3 className="font-serif text-xl font-medium text-ink-950 mb-2">
                {theme.title}
              </h3>
              <p className="text-sm text-ink-600 leading-relaxed">{theme.description}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
