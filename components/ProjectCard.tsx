'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink, FileText, Github, Globe } from 'lucide-react';
import { Project } from '@/lib/types';
import { Badge } from './Badge';

interface ProjectCardProps {
  project: Project;
}

const categoryLabels: Record<Project['category'], string> = {
  systems: 'Production System',
  research: 'Research System',
  opensource: 'Open Source',
  entrepreneurship: 'Founded Venture',
  'ml-ai': 'ML & AI',
};

const categoryVariants: Record<Project['category'], 'ink' | 'teal' | 'primary' | 'warning' | 'default'> = {
  systems: 'ink',
  research: 'teal',
  opensource: 'default',
  entrepreneurship: 'primary',
  'ml-ai': 'teal',
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group bg-surface rounded-xl border border-paper-border p-6 flex flex-col h-full transition-all duration-200 hover:border-ink-900/30 hover:shadow-[0_14px_34px_-18px_rgba(14,16,20,0.2)] hover:-translate-y-0.5">
      {/* Header Row */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <Badge variant={categoryVariants[project.category]} className="font-mono text-[11px]">
          {categoryLabels[project.category]}
        </Badge>
        <span className="font-mono text-xs text-ink-500">{project.date}</span>
      </div>

      {/* Title & Subtitle */}
      <Link href={`/projects/${project.id}`} className="block mb-2">
        <h3 className="font-serif text-2xl font-medium text-ink-950 tracking-tight group-hover:text-vermilion-600 transition-colors">
          {project.title}
        </h3>
        {project.subtitle && (
          <p className="text-xs font-medium text-ink-500 mt-0.5">{project.subtitle}</p>
        )}
      </Link>

      {/* Description */}
      <p className="text-sm text-ink-600 leading-relaxed mb-5 flex-1">
        {project.description}
      </p>

      {/* Top Metrics Strip (if present) */}
      {project.metrics && project.metrics.length > 0 && (
        <div className="grid grid-cols-2 gap-2 mb-5">
          {project.metrics.slice(0, 2).map((metric) => (
            <div
              key={metric.label}
              className="rounded-lg bg-paper border border-paper-border/80 px-3 py-2"
            >
              <div className="font-mono text-sm font-semibold text-ink-950">
                {metric.value}
              </div>
              <div className="text-[11px] text-ink-500 leading-tight mt-0.5">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Technologies */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.technologies.slice(0, 5).map((tech) => (
          <span
            key={tech}
            className="px-2 py-0.5 rounded bg-paper-muted text-ink-700 font-mono text-[11px]"
          >
            {tech}
          </span>
        ))}
        {project.technologies.length > 5 && (
          <span className="px-2 py-0.5 rounded bg-paper-muted text-ink-500 font-mono text-[11px]">
            +{project.technologies.length - 5}
          </span>
        )}
      </div>

      {/* Footer Actions */}
      <div className="flex items-center justify-between gap-3 pt-4 border-t border-paper-border">
        <Link
          href={`/projects/${project.id}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-950 hover:text-vermilion-600 transition-colors"
        >
          <span>Read details</span>
          <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
        </Link>

        <div className="flex items-center gap-2.5 text-ink-500">
          {project.links?.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} GitHub`}
              className="hover:text-ink-950 transition-colors"
            >
              <Github size={16} />
            </a>
          )}
          {project.links?.paper && (
            <a
              href={project.links.paper}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} Paper`}
              className="hover:text-ink-950 transition-colors"
            >
              <FileText size={16} />
            </a>
          )}
          {project.links?.website && project.links.website !== '#' && (
            <a
              href={project.links.website}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} Website`}
              className="hover:text-ink-950 transition-colors"
            >
              <Globe size={16} />
            </a>
          )}
          {project.links?.demo && (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} Demo`}
              className="hover:text-ink-950 transition-colors"
            >
              <ExternalLink size={16} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
