import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { Badge } from './Badge';
import { formatDate } from '@/lib/utils';

interface BlogCardProps {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  tags: string[];
  readingTime: number;
  index?: number;
  coverImage?: string;
  basePath?: string;
  meta?: React.ReactNode;
}

export function BlogCard({
  slug,
  title,
  excerpt,
  date,
  tags,
  readingTime,
  coverImage,
  basePath = '/blog',
  meta,
}: BlogCardProps) {
  return (
    <Link href={`${basePath}/${slug}`} className="group block h-full">
      <article className="bg-surface rounded-xl border border-paper-border overflow-hidden flex flex-col h-full transition-all duration-200 hover:border-ink-900/30 hover:shadow-[0_14px_34px_-18px_rgba(14,16,20,0.2)] hover:-translate-y-0.5">
        {coverImage && (
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-paper-muted border-b border-paper-border">
            <Image
              src={coverImage}
              alt={title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </div>
        )}
        <div className="p-6 flex flex-col flex-1">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-ink-500 mb-3">
            <span className="inline-flex items-center gap-1">
              <Calendar size={13} />
              {formatDate(date)}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock size={13} />
              {readingTime} min read
            </span>
          </div>

          <h3 className="font-serif text-xl font-medium text-ink-950 tracking-tight mb-2.5 group-hover:text-vermilion-600 transition-colors">
            {title}
          </h3>

          <p className="text-sm text-ink-600 leading-relaxed mb-5 line-clamp-3 flex-1">
            {excerpt}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="default" className="font-mono text-[11px]">
                {tag}
              </Badge>
            ))}
            {meta}
          </div>

          <div className="pt-3.5 border-t border-paper-border text-sm font-medium text-ink-950 group-hover:text-vermilion-600 inline-flex items-center gap-1.5 transition-colors">
            <span>Read article</span>
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
          </div>
        </div>
      </article>
    </Link>
  );
}
