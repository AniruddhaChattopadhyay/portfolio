'use client';

import React, { useState } from 'react';
import { PageHeader } from '@/components/PageHeader';
import { Section } from '@/components/Section';
import { ProjectCard } from '@/components/ProjectCard';
import { featuredProjects } from '@/lib/data';
import { ProjectCategory } from '@/lib/types';
import { cn } from '@/lib/utils';

const categories: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'systems', label: 'Production Systems' },
  { id: 'research', label: 'Research' },
  { id: 'opensource', label: 'Open Source' },
  { id: 'entrepreneurship', label: 'Founded Ventures' },
];

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<'all' | ProjectCategory>('all');

  const filteredProjects =
    activeCategory === 'all'
      ? featuredProjects
      : featuredProjects.filter((p) => p.category === activeCategory);

  return (
    <>
      <PageHeader
        eyebrow="Selected Work"
        title="Production systems, research tools & founded ventures"
        subtitle="Multi-tenant agentic architectures in production (Delta, KonversAI), open-source optimization and verification frameworks, and startups built from zero."
      />

      {/* Filter Bar */}
      <div className="bg-paper-muted/60 border-b border-paper-border py-5">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-wrap items-center gap-2">
          {categories.map((cat) => {
            const count =
              cat.id === 'all'
                ? featuredProjects.length
                : featuredProjects.filter((p) => p.category === cat.id).length;
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  'px-3.5 py-1.5 rounded-lg font-mono text-xs transition-colors cursor-pointer border',
                  active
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

      <Section className="bg-paper">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Section>
    </>
  );
}
