'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { cn } from '@/lib/utils';
import { List } from 'lucide-react';

interface TOCItem {
  id: string;
  text: string;
  level: number;
}

interface TableOfContentsProps {
  content: string;
}

export function TableOfContents({ content }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>('');

  const headings = useMemo<TOCItem[]>(() => {
    const headingRegex = /^(#{2,4})\s+(.+)$/gm;
    const matches: TOCItem[] = [];
    let match;

    while ((match = headingRegex.exec(content)) !== null) {
      const level = match[1].length;
      const text = match[2].trim();
      const id = text
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

      matches.push({ id, text, level });
    }

    return matches;
  }, [content]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-80px 0px -80% 0px' }
    );

    headings.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) {
    return null;
  }

  return (
    <nav className="toc bg-paper-muted/70 border border-paper-border rounded-xl p-5 my-8 not-prose">
      <div className="flex items-center gap-2 mb-3.5 text-ink-900 font-mono text-xs uppercase tracking-[0.14em] font-semibold">
        <List className="h-4 w-4 text-vermilion-600" />
        <span>Table of Contents</span>
      </div>
      <ul className="space-y-1.5">
        {headings.map(({ id, text, level }) => (
          <li key={id} style={{ paddingLeft: `${(level - 2) * 16}px` }}>
            <a
              href={`#${id}`}
              className={cn(
                'block text-sm py-1 border-l-2 pl-3 transition-colors hover:text-vermilion-600',
                activeId === id
                  ? 'border-vermilion-600 text-vermilion-700 font-medium'
                  : 'border-transparent text-ink-600 hover:border-paper-border'
              )}
              onClick={(e) => {
                e.preventDefault();
                const element = document.getElementById(id);
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                  setActiveId(id);
                }
              }}
            >
              {text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function TOC() {
  const [headings, setHeadings] = useState<TOCItem[]>([]);

  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      const elements = document.querySelectorAll('article h2, article h3, article h4');
      const items: TOCItem[] = [];

      elements.forEach((el) => {
        const level = parseInt(el.tagName[1], 10);
        const text = el.textContent || '';
        const id =
          el.id ||
          text
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '');

        if (id) {
          items.push({ id, text, level });
        }
      });

      setHeadings(items);
    });

    return () => window.cancelAnimationFrame(rafId);
  }, []);

  if (headings.length === 0) {
    return null;
  }

  return (
    <nav className="toc bg-paper-muted/70 border border-paper-border rounded-xl p-5 my-8 not-prose">
      <div className="flex items-center gap-2 mb-3.5 text-ink-900 font-mono text-xs uppercase tracking-[0.14em] font-semibold">
        <List className="h-4 w-4 text-vermilion-600" />
        <span>Table of Contents</span>
      </div>
      <ul className="space-y-1.5">
        {headings.map(({ id, text, level }) => (
          <li key={id} style={{ paddingLeft: `${(level - 2) * 16}px` }}>
            <a
              href={`#${id}`}
              className="block text-sm py-1 border-l-2 pl-3 transition-colors hover:text-vermilion-600 border-transparent text-ink-600 hover:border-paper-border"
              onClick={(e) => {
                e.preventDefault();
                const element = document.getElementById(id);
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              {text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
