'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { featuredProjects } from '@/lib/data';
import { SystemDiagram } from './SystemDiagram';
import { cn } from '@/lib/utils';

const flagshipIds = ['delta', 'konversai'] as const;

export function FlagshipShowcase() {
  const [activeId, setActiveId] = useState<(typeof flagshipIds)[number]>('delta');
  const systems = flagshipIds
    .map((id) => featuredProjects.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const active = systems.find((s) => s.id === activeId) ?? systems[0];

  if (!active) return null;

  return (
    <section className="bg-ink-950 text-paper bg-ink-grid border-b border-white/10 py-18 md:py-26">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-10 border-b border-white/12">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-vermilion-200 mb-2.5">
              01 / Currently Building in Production
            </p>
            <h2 className="text-3xl md:text-4xl font-serif font-medium tracking-tight text-white">
              Two multi-tenant AI systems shipped daily
            </h2>
            <p className="mt-2.5 text-base md:text-lg text-ink-300 leading-relaxed">
              My research questions come directly from operating real LLM systems where isolation,
              retrieval fidelity, latency, and drift actually matter.
            </p>
          </div>

          {/* Interactive System Switcher */}
          <div
            role="tablist"
            aria-label="Production AI systems"
            className="inline-flex rounded-xl bg-white/[0.06] p-1 border border-white/12 self-start md:self-auto"
          >
            {systems.map((sys, idx) => {
              const selected = sys.id === active.id;
              return (
                <button
                  key={sys.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveId(sys.id as (typeof flagshipIds)[number])}
                  className={cn(
                    'px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer flex items-center gap-2',
                    selected
                      ? 'bg-paper text-ink-950 shadow-xs'
                      : 'text-ink-300 hover:text-white'
                  )}
                >
                  <span className="font-mono text-xs opacity-65">0{idx + 1}</span>
                  <span>{sys.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active System Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Narrative + Highlights */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-vermilion-600/20 border border-vermilion-500/40 text-vermilion-200 font-mono text-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-vermilion-500" />
                  ACTIVE PRODUCTION
                </span>
                <span className="font-mono text-xs text-ink-400">
                  {active.organization} · {active.date}
                </span>
              </div>
              <h3 className="font-serif text-3xl text-white font-medium tracking-tight mb-2">
                {active.title}
              </h3>
              <p className="text-sm font-medium text-teal-100/90 mb-4">{active.subtitle}</p>
              <p className="text-sm sm:text-base text-ink-300 leading-relaxed">
                {active.description}
              </p>
            </div>

            {/* Key Metrics */}
            {active.metrics && (
              <div className="grid grid-cols-2 gap-3">
                {active.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3"
                  >
                    <div className="font-mono text-lg font-semibold text-white">{m.value}</div>
                    <div className="text-xs text-ink-400 mt-0.5">{m.label}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={`/projects/${active.id}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-vermilion-600 text-white text-sm font-medium hover:bg-vermilion-500 transition-colors"
              >
                Read Architecture Case Study
                <ArrowRight size={16} />
              </Link>
              {active.links?.website && (
                <a
                  href={active.links.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-white/18 text-sm text-ink-200 hover:bg-white/10 hover:text-white transition-colors"
                >
                  Visit {active.title}
                  <ExternalLink size={14} />
                </a>
              )}
            </div>
          </div>

          {/* Right Diagram + Key Engineering Decisions */}
          <div className="lg:col-span-7 space-y-5">
            {active.diagramKey && (
              <div className="rounded-2xl border border-white/12 bg-ink-900/90 p-4 sm:p-5 overflow-x-auto">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-400">
                    System Schematic · {active.title}
                  </span>
                  <span className="font-mono text-[11px] text-teal-100/75">
                    {active.role}
                  </span>
                </div>
                <SystemDiagram
                  variant={active.diagramKey}
                  className="w-full min-w-[540px] h-auto"
                />
              </div>
            )}

            {active.highlights && (
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-400 mb-4">
                  Core Engineering Highlights
                </p>
                <ul className="space-y-3">
                  {active.highlights.slice(0, 3).map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-ink-200 leading-relaxed">
                      <CheckCircle2
                        size={16}
                        className="text-vermilion-500 shrink-0 mt-0.5"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-white/10">
                  {active.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-md bg-white/[0.06] border border-white/10 font-mono text-[11px] text-ink-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
