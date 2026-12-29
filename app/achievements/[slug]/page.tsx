'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Trophy,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { Section } from '@/components/Section';
import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';
import { awards } from '@/lib/data';

export default function AchievementPage() {
  const params = useParams();
  const slug = params.slug as string;
  const award = awards.find((a) => a.id === slug);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!award) {
    return (
      <Section className="bg-paper py-24">
        <div className="text-center max-w-md mx-auto">
          <h1 className="font-serif text-4xl font-medium text-ink-950 mb-4">
            Achievement Not Found
          </h1>
          <p className="text-ink-600 mb-8">
            The achievement you&apos;re looking for doesn&apos;t exist.
          </p>
          <Link href="/achievements">
            <Button variant="primary">Back to Achievements</Button>
          </Link>
        </div>
      </Section>
    );
  }

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const nextImage = () => {
    if (award.images) {
      setCurrentImageIndex((prev) => (prev + 1) % award.images!.length);
    }
  };

  const prevImage = () => {
    if (award.images) {
      setCurrentImageIndex((prev) => (prev - 1 + award.images!.length) % award.images!.length);
    }
  };

  return (
    <>
      <section className="bg-ink-950 text-paper bg-ink-grid border-b border-white/10 py-14 md:py-20">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <Link
            href="/achievements"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-ink-300 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft size={14} />
            Back to Achievements
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-vermilion-600/25 border border-vermilion-500/40 text-vermilion-200">
              <Trophy size={20} />
            </span>
            <span className="px-2.5 py-0.5 rounded-md bg-white/10 font-mono text-xs uppercase text-paper">
              {award.category}
            </span>
            <span className="font-mono text-xs text-ink-300">{award.date}</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-white mb-3">
            {award.title}
          </h1>
          <p className="font-mono text-sm text-teal-100/85 mb-4">{award.organization}</p>
          <p className="text-base sm:text-lg text-ink-300 leading-relaxed max-w-3xl">
            {award.description}
          </p>

          {award.link && (
            <div className="mt-7">
              <a href={award.link} target="_blank" rel="noopener noreferrer">
                <Button variant="outline-light">
                  <ExternalLink size={15} />
                  View Official Post / Proof
                </Button>
              </a>
            </div>
          )}
        </div>
      </section>

      {award.longDescription && (
        <Section className="bg-paper border-b border-paper-border">
          <div className="max-w-4xl mx-auto">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-vermilion-600 mb-2">
              Field Notes
            </p>
            <h2 className="font-serif text-3xl font-medium text-ink-950 mb-8">The Story</h2>

            <div className="space-y-5 text-base text-ink-700 leading-relaxed">
              {award.longDescription.split('\n\n').map((paragraph, index) => {
                if (paragraph.startsWith('**') && paragraph.includes(':**')) {
                  const parts = paragraph.split(':**');
                  const header = parts[0].replace(/\*\*/g, '');
                  const content = parts.slice(1).join(':**').trim();
                  return (
                    <div key={index} className="rounded-xl border border-paper-border bg-surface p-5">
                      <h3 className="font-serif text-xl font-medium text-ink-950 mb-2">{header}</h3>
                      {content.includes('•') ? (
                        <ul className="space-y-2">
                          {content.split('\n').map((line, i) => (
                            <li key={i} className="flex items-start gap-2.5 text-sm sm:text-base">
                              <span className="text-vermilion-600 font-mono text-xs mt-1">▸</span>
                              <span>{line.replace(/^•\s*/, '')}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p>{content}</p>
                      )}
                    </div>
                  );
                }

                if (paragraph.includes('•')) {
                  const lines = paragraph.split('\n');
                  return (
                    <ul key={index} className="space-y-2.5 pl-1">
                      {lines.map((line, lineIndex) => (
                        <li key={lineIndex} className="flex items-start gap-2.5">
                          <span className="text-vermilion-600 font-mono text-xs mt-1.5">▸</span>
                          <span>{line.replace(/^•\s*/, '')}</span>
                        </li>
                      ))}
                    </ul>
                  );
                }

                if (paragraph.startsWith('*') && paragraph.includes(':*')) {
                  const match = paragraph.match(/^\*([^*]+)\*:?\s*(.*)/);
                  if (match) {
                    return (
                      <div key={index} className="rounded-xl border border-paper-border bg-surface p-5">
                        <h4 className="font-serif text-lg font-medium text-ink-950 mb-1">
                          {match[1]}
                        </h4>
                        <p className="text-sm sm:text-base text-ink-600">{match[2]}</p>
                      </div>
                    );
                  }
                }

                return <p key={index}>{paragraph}</p>;
              })}
            </div>

            {award.technologies && award.technologies.length > 0 && (
              <div className="mt-10 pt-8 border-t border-paper-border">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-500 mb-3">
                  Stack &amp; Skills
                </p>
                <div className="flex flex-wrap gap-2">
                  {award.technologies.map((tech) => (
                    <Badge key={tech} variant="default" className="font-mono text-xs py-1 px-3">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Section>
      )}

      {/* Photo Gallery */}
      {award.images && award.images.length > 0 && (
        <Section className="bg-paper-muted/50">
          <div className="max-w-5xl mx-auto">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-vermilion-600 mb-2">
              Photos
            </p>
            <h2 className="font-serif text-3xl font-medium text-ink-950 mb-6">Gallery</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {award.images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => openLightbox(index)}
                  className="relative aspect-video rounded-xl overflow-hidden border border-paper-border bg-ink-900 cursor-pointer group text-left"
                >
                  <Image
                    src={image}
                    alt={`${award.title} — Photo ${index + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-ink-950/0 group-hover:bg-ink-950/35 transition-colors flex items-center justify-center">
                    <span className="font-mono text-xs uppercase tracking-wider text-white opacity-0 group-hover:opacity-100 transition-opacity px-3 py-1.5 rounded-md bg-ink-950/75">
                      Expand
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </Section>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && award.images && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-ink-950/95 flex items-center justify-center p-4"
            onClick={() => setLightboxOpen(false)}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="absolute top-5 right-5 p-2 text-white/75 hover:text-white transition-colors z-50 cursor-pointer"
              aria-label="Close lightbox"
            >
              <X size={28} />
            </button>

            {award.images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    prevImage();
                  }}
                  className="absolute left-5 p-3 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full cursor-pointer z-50"
                  aria-label="Previous image"
                >
                  <ChevronLeft size={28} />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    nextImage();
                  }}
                  className="absolute right-5 p-3 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full cursor-pointer z-50"
                  aria-label="Next image"
                >
                  <ChevronRight size={28} />
                </button>
              </>
            )}

            <div
              className="relative max-w-[90vw] max-h-[85vh] w-full h-full"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={award.images[currentImageIndex]}
                alt={`${award.title} — Photo ${currentImageIndex + 1}`}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>

            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 font-mono text-xs text-white/75">
              {currentImageIndex + 1} / {award.images.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
