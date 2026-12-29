import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FileText,
  Github,
  Globe,
} from 'lucide-react';
import { Section } from '@/components/Section';
import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';
import { SystemDiagram } from '@/components/SystemDiagram';
import { featuredProjects } from '@/lib/data';

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return featuredProjects.map((project) => ({ slug: project.id }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = featuredProjects.find((p) => p.id === slug);

  if (!project) {
    return { title: 'Project Not Found' };
  }

  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = featuredProjects.find((p) => p.id === slug);

  if (!project) {
    notFound();
  }

  const related = featuredProjects.filter((p) => p.id !== project.id).slice(0, 2);

  return (
    <>
      {/* Editorial Case-Study Header */}
      <section className="bg-ink-950 text-paper bg-ink-grid border-b border-white/10 py-14 md:py-20">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-ink-300 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft size={14} />
            Back to Selected Work
          </Link>

          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="px-2.5 py-0.5 rounded-md bg-vermilion-600/25 border border-vermilion-500/40 text-vermilion-200 font-mono text-xs uppercase">
              {project.category}
            </span>
            {project.organization && (
              <span className="font-mono text-xs text-ink-300">{project.organization}</span>
            )}
            <span className="font-mono text-xs text-ink-400">· {project.date}</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-white mb-3">
            {project.title}
          </h1>
          {project.subtitle && (
            <p className="text-lg text-teal-100/90 font-medium mb-5">{project.subtitle}</p>
          )}
          <p className="text-base sm:text-lg text-ink-300 leading-relaxed max-w-3xl mb-8">
            {project.description}
          </p>

          {/* Metrics Row */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3.5"
                >
                  <div className="font-mono text-xl font-semibold text-white">
                    {metric.value}
                  </div>
                  <div className="text-xs text-ink-400 mt-1">{metric.label}</div>
                </div>
              ))}
            </div>
          )}

          {/* External Links */}
          {project.links && (
            <div className="flex flex-wrap gap-3">
              {project.links.github && (
                <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline-light">
                    <Github size={15} />
                    View Repository
                  </Button>
                </a>
              )}
              {project.links.paper && (
                <a href={project.links.paper} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline-light">
                    <FileText size={15} />
                    Read Paper
                  </Button>
                </a>
              )}
              {project.links.website && project.links.website !== '#' && (
                <a href={project.links.website} target="_blank" rel="noopener noreferrer">
                  <Button variant="accent">
                    <Globe size={15} />
                    Visit Website
                    <ExternalLink size={13} />
                  </Button>
                </a>
              )}
              {project.links.demo && (
                <a href={project.links.demo} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline-light">
                    <ExternalLink size={15} />
                    Live Demo
                  </Button>
                </a>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Architecture Schematic (when present) */}
      {project.diagramKey && (
        <section className="bg-ink-900 border-b border-white/10 py-10">
          <div className="max-w-5xl mx-auto px-5 sm:px-8">
            <div className="flex items-center justify-between mb-4">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-400">
                System Architecture Schematic
              </p>
              {project.role && (
                <span className="font-mono text-xs text-teal-100/80">{project.role}</span>
              )}
            </div>
            <div className="rounded-2xl border border-white/10 bg-ink-950/75 p-4 sm:p-6 overflow-x-auto">
              <SystemDiagram
                variant={project.diagramKey}
                className="w-full min-w-[560px] h-auto"
              />
            </div>
          </div>
        </section>
      )}

      {/* Body Details */}
      <Section className="bg-paper">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Narrative & Architecture Breakdown */}
          <div className="lg:col-span-8 space-y-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-vermilion-600 mb-2">
                Overview
              </p>
              <h2 className="font-serif text-3xl font-medium text-ink-950 mb-4">
                System Context &amp; Design
              </h2>
              <p className="text-base text-ink-700 leading-relaxed">{project.longDescription}</p>
            </div>

            {project.architecture && project.architecture.length > 0 && (
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-vermilion-600 mb-2">
                  Pipeline Stages
                </p>
                <h2 className="font-serif text-3xl font-medium text-ink-950 mb-5">
                  How It Works End-to-End
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.architecture.map((step) => (
                    <div
                      key={step.stage}
                      className="rounded-xl border border-paper-border bg-surface p-5"
                    >
                      <p className="font-mono text-[11px] uppercase tracking-wider text-vermilion-600 mb-1.5">
                        {step.stage}
                      </p>
                      <h3 className="font-serif text-lg font-medium text-ink-950 mb-1.5">
                        {step.title}
                      </h3>
                      <p className="text-sm text-ink-600 leading-relaxed">{step.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {project.highlights && project.highlights.length > 0 && (
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-vermilion-600 mb-2">
                  Engineering Decisions
                </p>
                <h2 className="font-serif text-3xl font-medium text-ink-950 mb-5">
                  Key Contributions &amp; Trade-Offs
                </h2>
                <ul className="space-y-3.5">
                  {project.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="rounded-xl border border-paper-border bg-surface p-4 flex items-start gap-3 text-sm sm:text-base text-ink-700 leading-relaxed"
                    >
                      <CheckCircle2
                        size={18}
                        className="text-vermilion-600 shrink-0 mt-0.5"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right Sidebar Metadata */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-xl border border-paper-border bg-surface p-6">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-500 mb-4">
                Project Dossier
              </p>
              <dl className="space-y-4 text-sm">
                {project.role && (
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-400">
                      Role
                    </dt>
                    <dd className="text-ink-950 font-medium mt-0.5">{project.role}</dd>
                  </div>
                )}
                {project.organization && (
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-400">
                      Organization
                    </dt>
                    <dd className="text-ink-950 font-medium mt-0.5">{project.organization}</dd>
                  </div>
                )}
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-400">
                    Timeline
                  </dt>
                  <dd className="text-ink-950 font-medium mt-0.5">{project.date}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-400 mb-2">
                    Technology Stack
                  </dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="default" className="font-mono text-[11px]">
                        {tech}
                      </Badge>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-xl border border-paper-border bg-paper-muted p-6">
              <h3 className="font-serif text-xl font-medium text-ink-950 mb-2">
                Want to discuss this architecture?
              </h3>
              <p className="text-sm text-ink-600 leading-relaxed mb-4">
                Happy to share lessons learned on multi-tenant guardrails, hybrid RAG, evaluation,
                and agent reliability.
              </p>
              <Link href="/contact">
                <Button variant="primary" size="sm" className="w-full">
                  Get in Touch
                  <ArrowRight size={14} />
                </Button>
              </Link>
            </div>
          </aside>
        </div>
      </Section>

      {/* Continue Reading */}
      <Section className="bg-paper-muted/60 border-t border-paper-border">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-2xl font-medium text-ink-950">More Selected Work</h2>
            <Link
              href="/projects"
              className="text-sm font-mono text-vermilion-600 hover:text-vermilion-700 inline-flex items-center gap-1"
            >
              All projects <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/projects/${item.id}`}
                className="group rounded-xl border border-paper-border bg-surface p-6 hover:border-ink-900/35 transition-colors"
              >
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink-500 mb-1.5">
                  {item.organization || item.category} · {item.date}
                </p>
                <h3 className="font-serif text-2xl font-medium text-ink-950 group-hover:text-vermilion-600 transition-colors mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-ink-600 line-clamp-2">{item.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
