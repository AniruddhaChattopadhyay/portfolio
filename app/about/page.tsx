import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Download, GraduationCap, MapPin } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { Section, SectionHeader } from '@/components/Section';
import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';
import { education, profile, technicalStack } from '@/lib/data';

export const metadata = {
  title: 'About',
  description:
    'Background, education at IIT Kharagpur, research collaborators, and technical stack of Aniruddha Chattopadhyay.',
};

const collaborators = [
  {
    name: 'Prof. Kaushik Roy',
    affiliation: 'Assistant Professor, University of Alabama',
    work: 'Neurosymbolic AI, Metatuning, Vouch, TraceForge & QBranch',
  },
  {
    name: 'Prof. Plaban Kumar Bhowmick',
    affiliation: 'Head, Dept. of Artificial Intelligence, IIT Kharagpur',
    work: 'M.Tech Thesis Advisor · Academic Genealogy Graphs (JCDL 2020, SSRN 2024)',
  },
  {
    name: 'Raj Dandekar',
    affiliation: 'MIT',
    work: 'Metatuning (NeSy 2025 & Neurosymbolic AI 2026)',
  },
  {
    name: 'Ashraf Abdul-Muumin',
    affiliation: 'University of Alabama',
    work: 'Vouch (arXiv 2611.31736), TraceForge (arXiv 2612.10029) & QBranch',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="An engineer who builds production AI — and a researcher who tests its limits"
        subtitle="IIT Kharagpur dual-degree alumnus working across multi-tenant agentic systems, hybrid RAG, neurosymbolic reasoning, and verifiable LLM evaluation."
      />

      {/* Bio + Photos */}
      <Section className="bg-paper border-b border-paper-border">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5 text-base text-ink-700 leading-relaxed">
            <p className="text-lg text-ink-900 font-medium leading-relaxed">
              My work sits at the intersection of two worlds that too rarely talk to each other:
              high-stakes production AI engineering and empirical neurosymbolic AI research.
            </p>
            <p>
              In production, I architect multi-tenant agentic systems where correctness is
              non-negotiable. At <strong className="text-ink-950">PVX Partners</strong>, I lead core
              development on{' '}
              <Link href="/projects/delta" className="text-vermilion-600 underline underline-offset-4">
                Delta
              </Link>
              , a natural-language-to-ClickHouse SQL analytics copilot and autonomous monitoring
              engine enforcing strict tenant isolation at SQL-rewrite time. In parallel with{' '}
              <strong className="text-ink-950">Mosaiq AI</strong>, I am a core contributor to{' '}
              <Link
                href="/projects/konversai"
                className="text-vermilion-600 underline underline-offset-4"
              >
                KonversAI
              </Link>
              , shipping hybrid BM25 + pgvector + Cohere Rerank retrieval, source-disagreement
              detection, Twilio + OpenAI Live voice agents, and fleet-wide polite web crawling.
            </p>
            <p>
              In research, those same production failure modes shape my papers: studying when
              judge-guided prompt refinement helps or plateaus (
              <strong className="text-ink-950">Metatuning</strong>, NeSy 2025 &amp; Neurosymbolic AI
              2026), defending tool-calling agents against post-deployment schema and candidate-set
              drift (<strong className="text-ink-950">SchemaShield-Lite</strong>, NGEN-AI 2026),
              verifying counterfactual interventions on LLM-generated simulators (
              <strong className="text-ink-950">Vouch</strong>, 2026), and auditing what questions
              raw process records can genuinely answer (
              <strong className="text-ink-950">TraceForge</strong>, 2026).
            </p>
            <p>
              Earlier, I built LLM evaluation SDKs and Garak red-teaming agents at{' '}
              <strong className="text-ink-950">Maxim AI</strong>, commercial &amp; logistics ML at{' '}
              <strong className="text-ink-950">AB InBev</strong> (Pint Award), volunteered as Lead ML
              Engineer for <strong className="text-ink-950">Turn The Bus NGO</strong>, and co-founded
              ventures including <strong className="text-ink-950">Care4U</strong> (acquired by the
              Government of West Bengal, serving 1M+ elderly users),{' '}
              <strong className="text-ink-950">Bookopedia</strong> ($750K ARR), and{' '}
              <strong className="text-ink-950">2Vid</strong>.
            </p>

            <div className="flex flex-wrap gap-3 pt-4">
              <a href={profile.links.cv} download>
                <Button variant="primary">
                  <Download size={15} />
                  Download Full CV
                </Button>
              </a>
              <Link href="/research">
                <Button variant="outline">
                  Read Publications
                  <ArrowRight size={15} />
                </Button>
              </Link>
            </div>
          </div>

          {/* Editorial Photo Stack */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-surface rounded-2xl border border-paper-border p-2.5">
              <div className="relative aspect-[4/3.3] rounded-xl overflow-hidden bg-ink-900">
                <Image
                  src="/images/profile-photo2.jpeg"
                  alt="Aniruddha Chattopadhyay near the Golden Gate Bridge in San Francisco"
                  fill
                  sizes="(max-width: 1024px) 100vw, 440px"
                  className="object-cover object-[50%_42%]"
                />
              </div>
              <div className="flex items-center justify-between px-2 pt-2.5 pb-1 font-mono text-[11px] text-ink-500">
                <span className="inline-flex items-center gap-1">
                  <MapPin size={12} />
                  San Francisco · Hackathon Circuit &apos;25
                </span>
                <span>Golden Gate</span>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Education */}
      <Section className="bg-paper-muted/50 border-b border-paper-border">
        <SectionHeader
          eyebrow="01 / Education"
          title={education.institution}
          subtitle={`Dual Degree (10 semesters) · ${education.period} · CGPA ${education.cgpa}`}
        />

        <div className="rounded-2xl border border-paper-border bg-surface p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-vermilion-50 text-vermilion-600 border border-vermilion-100">
                  <GraduationCap size={18} />
                </span>
                <span className="font-mono text-xs uppercase tracking-wider text-ink-500">
                  {education.period} · CGPA {education.cgpa}
                </span>
              </div>

              <div className="space-y-1.5">
                {education.degrees.map((deg) => (
                  <p key={deg} className="font-serif text-xl font-medium text-ink-950">
                    {deg}
                  </p>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <Badge variant="primary">{education.specialization}</Badge>
                <Badge variant="teal">{education.minor}</Badge>
              </div>

              <div className="pt-3 border-t border-paper-border space-y-2 text-sm text-ink-700">
                <p>
                  <strong className="text-ink-950">M.Tech Thesis:</strong> {education.thesis}
                </p>
                <p>
                  <strong className="text-ink-950">Advisor:</strong> {education.advisor}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-500 mb-3">
                Selected CS &amp; AI Coursework
              </p>
              <div className="flex flex-wrap gap-1.5">
                {education.coursework.map((course) => (
                  <span
                    key={course}
                    className="px-2.5 py-1 rounded-md bg-paper border border-paper-border text-xs text-ink-700"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Technical Stack */}
      <Section className="bg-paper border-b border-paper-border">
        <SectionHeader
          eyebrow="02 / Capabilities"
          title="Technical Stack & Systems Fluency"
          subtitle="Grouped by the layers I design and own across research prototypes and multi-tenant production deployments."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {technicalStack.map((col) => (
            <div
              key={col.group}
              className="rounded-xl border border-paper-border bg-surface p-6"
            >
              <h3 className="font-serif text-xl font-medium text-ink-950 mb-4 pb-3 border-b border-paper-border">
                {col.group}
              </h3>
              <ul className="space-y-2.5 text-sm text-ink-700">
                {col.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-vermilion-600 font-mono text-xs mt-0.5">▸</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Research Collaborators */}
      <Section className="bg-paper-muted/50">
        <SectionHeader
          eyebrow="03 / Academic Network"
          title="Research Advisors & Collaborators"
          subtitle="Grateful to work alongside researchers across University of Alabama, IIT Kharagpur, and MIT."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {collaborators.map((person) => (
            <div
              key={person.name}
              className="rounded-xl border border-paper-border bg-surface p-5"
            >
              <h3 className="font-serif text-xl font-medium text-ink-950">{person.name}</h3>
              <p className="font-mono text-xs text-vermilion-700 mt-0.5 mb-2">
                {person.affiliation}
              </p>
              <p className="text-sm text-ink-600 leading-relaxed">{person.work}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
