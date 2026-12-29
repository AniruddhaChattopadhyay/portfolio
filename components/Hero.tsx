'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from './Button';
import { profile } from '@/lib/data';

export function Hero() {
  return (
    <section className="relative bg-paper bg-editorial-grid border-b border-paper-border overflow-hidden">
      {/* Subtle warm radial light */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 right-0 h-[520px] w-[520px] rounded-full bg-vermilion-200/25 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-0 h-[360px] w-[360px] rounded-full bg-teal-100/35 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 py-14 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-surface border border-paper-border mb-7">
              <span className="h-2 w-2 rounded-full bg-vermilion-600 animate-pulse" />
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-700">
                AI Systems Engineer &amp; Neurosymbolic Researcher
              </span>
            </div>

            {/* Display Heading */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.65rem] leading-[1.07] tracking-[-0.025em] text-ink-950 font-medium mb-6">
              Building reliable AI agents{' '}
              <span className="italic text-vermilion-600 font-normal">
                — and studying why they break.
              </span>
            </h1>

            {/* Crisp Bio */}
            <p className="text-base sm:text-lg text-ink-700 leading-relaxed max-w-2xl mb-6">
              I&apos;m <strong className="font-semibold text-ink-950">Aniruddha Chattopadhyay</strong>,
              an IIT Kharagpur alumnus working at the boundary of production agentic systems and
              neurosymbolic AI research. Currently architecting{' '}
              <Link
                href="/projects/delta"
                className="text-ink-950 underline decoration-vermilion-500/60 underline-offset-4 hover:decoration-vermilion-600 font-medium"
              >
                Delta
              </Link>{' '}
              at PVX Partners and{' '}
              <Link
                href="/projects/konversai"
                className="text-ink-950 underline decoration-vermilion-500/60 underline-offset-4 hover:decoration-vermilion-600 font-medium"
              >
                KonversAI
              </Link>{' '}
              at Mosaiq AI, while publishing on judge-guided refinement, tool-interface drift, and
              verifiable LLM reasoning.
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 mb-8">
              <Link href="/projects">
                <Button size="lg" variant="primary">
                  Explore Selected Work
                  <ArrowRight size={17} />
                </Button>
              </Link>
              <Link href="/research">
                <Button size="lg" variant="outline">
                  Research &amp; Papers
                </Button>
              </Link>
              <a href={profile.links.cv} download>
                <Button size="lg" variant="ghost" className="text-ink-700">
                  <Download size={16} />
                  CV (PDF)
                </Button>
              </a>
            </div>

            {/* Social / Academic Links */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-5 border-t border-paper-border text-sm text-ink-600">
              <a
                href={profile.links.scholar}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-vermilion-600 transition-colors"
              >
                <GraduationCap size={16} />
                <span>Google Scholar</span>
                <ArrowUpRight size={13} className="opacity-60" />
              </a>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-vermilion-600 transition-colors"
              >
                <Github size={16} />
                <span>GitHub</span>
                <ArrowUpRight size={13} className="opacity-60" />
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-vermilion-600 transition-colors"
              >
                <Linkedin size={16} />
                <span>LinkedIn</span>
                <ArrowUpRight size={13} className="opacity-60" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 hover:text-vermilion-600 transition-colors"
              >
                <Mail size={16} />
                <span>{profile.email}</span>
              </a>
            </div>
          </motion.div>

          {/* Editorial Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="w-full max-w-[390px]">
              <div className="bg-surface rounded-2xl border border-paper-border p-3 shadow-[0_24px_56px_-28px_rgba(14,16,20,0.28)]">
                <div className="relative aspect-[4/4.4] w-full rounded-xl overflow-hidden bg-ink-900">
                  <Image
                    src="/images/profile.jpeg"
                    alt="Aniruddha Chattopadhyay at GitHub HQ in San Francisco"
                    fill
                    sizes="(max-width: 1024px) 90vw, 390px"
                    className="object-cover object-[50%_18%]"
                    priority
                  />
                  {/* Subtle bottom gradient for crisp caption legibility */}
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink-950/80 via-ink-950/25 to-transparent" />
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between text-[11px] font-mono text-white/90">
                    <span>GITHUB HQ · SAN FRANCISCO</span>
                    <span className="px-2 py-0.5 rounded bg-white/15 backdrop-blur-xs">
                      IIT KGP &apos;22
                    </span>
                  </div>
                </div>

                {/* Editorial Monograph Caption Strip */}
                <div className="pt-3.5 pb-1 px-1.5 grid grid-cols-3 gap-2 text-center divide-x divide-paper-border">
                  <div>
                    <div className="font-serif text-lg font-semibold text-ink-950">2,144</div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-ink-500">
                      &apos;26 Commits
                    </div>
                  </div>
                  <div>
                    <div className="font-serif text-lg font-semibold text-ink-950">6 Papers</div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-ink-500">
                      NeSy · NGEN-AI
                    </div>
                  </div>
                  <div>
                    <div className="font-serif text-lg font-semibold text-ink-950">1M+</div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-ink-500">
                      Care4U Users
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
