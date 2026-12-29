import React from 'react';
import Link from 'next/link';
import { ArrowRight, Award, Rocket, TrendingUp, Users } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { Section, SectionHeader } from '@/components/Section';
import { ProjectCard } from '@/components/ProjectCard';
import { Button } from '@/components/Button';
import { featuredProjects } from '@/lib/data';

export const metadata = {
  title: 'Entrepreneurship',
  description:
    'Ventures founded by Aniruddha Chattopadhyay: 2Vid, Care4U (acquired by Govt. of West Bengal), and Bookopedia ($750K ARR).',
};

const ventures = featuredProjects.filter((p) => p.category === 'entrepreneurship');

const highlights = [
  { icon: Rocket, value: '3', label: 'Ventures Founded' },
  { icon: Users, value: '1M+', label: 'Elderly Users on Care4U' },
  { icon: TrendingUp, value: '$750K', label: 'Peak Bookopedia ARR' },
  { icon: Award, value: '1 Exit', label: 'Acquired by Govt. of West Bengal' },
];

export default function EntrepreneurshipPage() {
  return (
    <>
      <PageHeader
        eyebrow="Founded Ventures"
        title="Entrepreneurship & Zero-to-One Products"
        subtitle="Building products from first commit to real users, revenue, and acquisition — from on-device elderly healthcare to used-book marketplaces and AI video synthesis."
      />

      {/* Metrics Strip */}
      <div className="bg-ink-950 text-paper border-b border-white/10 py-10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-5"
              >
                <Icon size={18} className="text-vermilion-500 mb-3" />
                <div className="font-serif text-3xl font-medium text-white">{item.value}</div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-ink-400 mt-1">
                  {item.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Ventures Grid */}
      <Section className="bg-paper border-b border-paper-border">
        <SectionHeader
          eyebrow="01 / Ventures"
          title="Companies & Products Founded"
          subtitle="Click into any venture for technical architecture, stack details, and outcomes."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ventures.map((venture) => (
            <ProjectCard key={venture.id} project={venture} />
          ))}
        </div>
      </Section>

      {/* Philosophy */}
      <Section className="bg-paper-muted/50">
        <div className="max-w-3xl mx-auto rounded-2xl border border-paper-border bg-surface p-8 sm:p-10">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-vermilion-600 mb-3">
            02 / Perspective
          </p>
          <blockquote className="font-serif text-2xl sm:text-3xl italic text-ink-950 leading-snug mb-6">
            &ldquo;Shipping for real users — whether elderly citizens, independent College Street
            booksellers, or growth teams — is the fastest way to learn which technical problems
            actually matter.&rdquo;
          </blockquote>
          <div className="space-y-4 text-sm sm:text-base text-ink-700 leading-relaxed mb-8">
            <p>
              Starting ventures during undergrad at IIT Kharagpur trained me to own the full loop:
              talking directly to users, designing constrained on-device or GPU pipelines, and
              iterating until a system holds up under real traffic.
            </p>
            <p>
              That founder mindset directly informs how I architect production AI systems today at
              PVX Partners and Mosaiq AI — obsessing over latency, data isolation, and observable
              outcomes rather than demo-only benchmarks.
            </p>
          </div>
          <Link href="/contact">
            <Button variant="primary">
              Discuss a Venture or Idea
              <ArrowRight size={15} />
            </Button>
          </Link>
        </div>
      </Section>
    </>
  );
}
