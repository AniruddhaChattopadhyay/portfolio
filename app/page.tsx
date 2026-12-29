import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Download,
  FlaskConical,
  GraduationCap,
  NotebookPen,
  Terminal,
} from 'lucide-react';
import { Hero } from '@/components/Hero';
import { FlagshipShowcase } from '@/components/FlagshipShowcase';
import { Section, SectionHeader } from '@/components/Section';
import { PublicationCard } from '@/components/PublicationCard';
import { ProjectCard } from '@/components/ProjectCard';
import { BlogCard } from '@/components/BlogCard';
import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';
import { CopyEmailButton } from '@/components/CopyEmailButton';
import {
  experiences,
  featuredProjects,
  ongoingResearch,
  profile,
  publications,
} from '@/lib/data';
import { getAllPosts } from '@/lib/mdx';

export default function Home() {
  const recentPublications = publications.slice(0, 4);
  const secondaryProjects = featuredProjects.filter(
    (p) => p.id !== 'delta' && p.id !== 'konversai'
  );
  const primaryExperiences = experiences.slice(0, 5);
  const latestPosts = getAllPosts().slice(0, 3);

  return (
    <>
      {/* Hero */}
      <Hero />

      {/* 01 / Currently Building — Delta & KonversAI */}
      <FlagshipShowcase />

      {/* 02 / Selected Research & Publications */}
      <Section className="bg-paper border-b border-paper-border">
        <SectionHeader
          eyebrow="02 / Research & Publications"
          title="Studying how LLM agents fail — and how to verify them"
          subtitle="Peer-reviewed publications and 2026 preprints spanning neurosymbolic prompt refinement, tool-interface drift, intervention-level simulator assurance, and academic knowledge graphs."
          action={
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={profile.links.scholar}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-paper-border bg-surface text-xs font-mono text-ink-800 hover:border-ink-900/40 transition-colors"
              >
                <GraduationCap size={15} className="text-vermilion-600" />
                <span>Google Scholar</span>
                <ArrowUpRight size={13} />
              </a>
              <Link
                href="/research"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-ink-950 text-paper text-xs font-mono hover:bg-vermilion-600 transition-colors"
              >
                <span>All {publications.length} Papers</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          }
        />

        {/* Active Research Strip */}
        <div className="mb-8 rounded-xl border border-teal-100 bg-teal-50/70 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-600 text-white mt-0.5">
              <FlaskConical size={17} />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-teal-700 font-semibold">
                  Active Research
                </span>
                <span className="text-xs text-ink-500 font-mono">
                  {ongoingResearch[0].period}
                </span>
              </div>
              <p className="text-sm sm:text-base font-medium text-ink-950">
                {ongoingResearch[0].title}
              </p>
              <p className="text-xs sm:text-sm text-ink-600 mt-0.5">
                {ongoingResearch[0].collaborators}
              </p>
            </div>
          </div>
          <Link
            href="/research#ongoing"
            className="shrink-0 inline-flex items-center gap-1 text-xs font-mono uppercase tracking-wider text-teal-700 hover:text-ink-950 transition-colors"
          >
            <span>Research Agenda</span>
            <ArrowRight size={13} />
          </Link>
        </div>

        {/* Publication Cards */}
        <div className="space-y-4">
          {recentPublications.map((pub, idx) => (
            <PublicationCard
              key={pub.id}
              publication={pub}
              index={idx}
              defaultExpanded={idx === 2}
            />
          ))}
        </div>
      </Section>

      {/* 03 / Open Source & Founded Ventures */}
      <Section className="bg-paper-muted/60 border-b border-paper-border">
        <SectionHeader
          eyebrow="03 / Open Source & Ventures"
          title="Systems, benchmarks & companies shipped from scratch"
          subtitle="From self-improving agent harnesses and distilled AI knowledge graphs to an acquired healthcare app serving 1M+ elderly users."
          action={
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-950 hover:text-vermilion-600 transition-colors"
            >
              <span>View full archive ({featuredProjects.length})</span>
              <ArrowRight size={16} />
            </Link>
          }
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {secondaryProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Section>

      {/* 04 / Career Snapshot */}
      <Section className="bg-paper border-b border-paper-border">
        <SectionHeader
          eyebrow="04 / Experience Ledger"
          title="Where I’ve built & shipped"
          subtitle="Bridging applied ML research, developer tooling, and high-throughput multi-tenant AI platforms."
          action={
            <Link
              href="/experience"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-950 hover:text-vermilion-600 transition-colors"
            >
              <span>Full timeline ({experiences.length} roles)</span>
              <ArrowRight size={16} />
            </Link>
          }
        />

        <div className="bg-surface rounded-2xl border border-paper-border divide-y divide-paper-border overflow-hidden">
          {primaryExperiences.map((exp) => (
            <div
              key={exp.id}
              className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start hover:bg-paper/60 transition-colors"
            >
              <div className="md:col-span-3">
                <p className="font-mono text-xs text-ink-500">
                  {exp.startDate} — {exp.endDate}
                </p>
                <p className="text-xs text-ink-500 mt-0.5">{exp.location}</p>
              </div>
              <div className="md:col-span-6">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-serif text-xl font-medium text-ink-950">
                    {exp.company}
                  </h3>
                  <Badge
                    variant={exp.endDate === 'Present' ? 'primary' : 'default'}
                    className="font-mono text-[10px] uppercase"
                  >
                    {exp.type}
                  </Badge>
                </div>
                <p className="text-sm font-medium text-vermilion-700 mt-0.5">
                  {exp.role}
                  {exp.product && (
                    <span className="text-ink-500 font-normal"> · {exp.product}</span>
                  )}
                </p>
                {exp.summary && (
                  <p className="text-sm text-ink-600 leading-relaxed mt-2">{exp.summary}</p>
                )}
              </div>
              <div className="md:col-span-3 md:text-right flex md:flex-col items-start md:items-end justify-between gap-2">
                {exp.impact && (
                  <p className="font-mono text-[11px] text-ink-700 leading-snug">
                    {exp.impact}
                  </p>
                )}
                {exp.projectLink && (
                  <Link
                    href={exp.projectLink}
                    className="inline-flex items-center gap-1 text-xs font-mono text-vermilion-600 hover:text-vermilion-700"
                  >
                    <span>Case study</span>
                    <ArrowUpRight size={13} />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* 05 / Writing & Field Notes */}
      <Section className="bg-paper-muted/50 border-b border-paper-border">
        <SectionHeader
          eyebrow="05 / Writing & Field Notes"
          title="Essays, research notes & weekly shipping logs"
          subtitle="Documenting systems design lessons, ongoing paper experiments, and engineering deep dives."
          action={
            <div className="flex flex-wrap gap-2">
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-surface border border-paper-border text-xs font-mono text-ink-800 hover:border-ink-900/40"
              >
                <BookOpen size={13} />
                Blog
              </Link>
              <Link
                href="/research-log"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-surface border border-paper-border text-xs font-mono text-ink-800 hover:border-ink-900/40"
              >
                <NotebookPen size={13} />
                Research Log
              </Link>
              <Link
                href="/work-log"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-surface border border-paper-border text-xs font-mono text-ink-800 hover:border-ink-900/40"
              >
                <Terminal size={13} />
                Work Log
              </Link>
            </div>
          }
        />

        {latestPosts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestPosts.map((post, idx) => (
              <BlogCard
                key={post.slug}
                slug={post.slug}
                title={post.title}
                excerpt={post.excerpt}
                date={post.date}
                tags={post.tags}
                readingTime={post.readingTime}
                coverImage={post.coverImage}
                index={idx}
              />
            ))}
          </div>
        )}
      </Section>

      {/* 06 / Closing CTA */}
      <Section className="bg-ink-950 text-paper bg-ink-grid">
        <div className="max-w-3xl mx-auto text-center">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-vermilion-200 mb-3">
            06 / Get in Touch
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-white mb-5">
            Building something ambitious in AI systems or research?
          </h2>
          <p className="text-base sm:text-lg text-ink-300 leading-relaxed mb-8">
            I&apos;m always glad to discuss research collaborations in neurosymbolic AI and agent
            reliability, hard production AI systems problems, or advising early-stage teams.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/contact">
              <Button size="lg" variant="accent">
                Start a Conversation
                <ArrowRight size={17} />
              </Button>
            </Link>
            <CopyEmailButton email={profile.email} variant="dark" />
            <a href={profile.links.cv} download>
              <Button size="lg" variant="outline-light">
                <Download size={16} />
                Download CV
              </Button>
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}
