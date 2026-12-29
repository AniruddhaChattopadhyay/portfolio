'use client';

import React, { useState } from 'react';
import { Section } from './Section';
import { BlogCard } from './BlogCard';
import { Badge } from './Badge';
import { Pagination } from './Pagination';
import { BlogPost } from '@/lib/types';
import { cn } from '@/lib/utils';

const statusVariants: Record<string, 'primary' | 'teal' | 'default'> = {
  ongoing: 'primary',
  completed: 'teal',
  paused: 'default',
};

function getPostStatus(post: BlogPost): string | undefined {
  return 'status' in post ? (post as BlogPost & { status: string }).status : undefined;
}

interface BlogClientWrapperProps {
  posts: BlogPost[];
  allTags: string[];
  currentPage?: number;
  totalPages?: number;
  basePath?: string;
  emptyTitle?: string;
  emptyMessage?: string;
  showStatus?: boolean;
}

export function BlogClientWrapper({
  posts,
  allTags,
  currentPage = 1,
  totalPages = 1,
  basePath = '/blog',
  emptyTitle = 'No entries yet',
  emptyMessage = 'Notes and long-form essays will appear here as they are published.',
  showStatus = false,
}: BlogClientWrapperProps) {
  const [selectedTag, setSelectedTag] = useState<string>('all');

  const filteredPosts =
    selectedTag === 'all'
      ? posts
      : posts.filter((post) => post.tags.includes(selectedTag));

  return (
    <>
      {allTags.length > 0 && (
        <div className="bg-paper-muted/60 border-b border-paper-border py-5">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs uppercase tracking-wider text-ink-500 mr-2">
              Filter:
            </span>
            <button
              type="button"
              onClick={() => setSelectedTag('all')}
              className={cn(
                'px-3 py-1 rounded-md font-mono text-xs transition-colors cursor-pointer border',
                selectedTag === 'all'
                  ? 'bg-ink-950 text-paper border-ink-950'
                  : 'bg-surface text-ink-700 border-paper-border hover:border-ink-900/30'
              )}
            >
              All ({posts.length})
            </button>
            {allTags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(tag)}
                className={cn(
                  'px-3 py-1 rounded-md font-mono text-xs transition-colors cursor-pointer border',
                  selectedTag === tag
                    ? 'bg-ink-950 text-paper border-ink-950'
                    : 'bg-surface text-ink-700 border-paper-border hover:border-ink-900/30'
                )}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      )}

      <Section className="bg-paper">
        {filteredPosts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post, index) => (
                <BlogCard
                  key={post.slug}
                  slug={post.slug}
                  title={post.title}
                  excerpt={post.excerpt}
                  date={post.date}
                  tags={post.tags}
                  readingTime={post.readingTime}
                  index={index}
                  coverImage={post.coverImage}
                  basePath={basePath}
                  meta={
                    showStatus && getPostStatus(post) ? (
                      <Badge
                        variant={statusVariants[getPostStatus(post)!] || 'default'}
                        className="font-mono text-[11px] capitalize"
                      >
                        {getPostStatus(post)}
                      </Badge>
                    ) : undefined
                  }
                />
              ))}
            </div>

            {selectedTag === 'all' && totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                basePath={basePath}
              />
            )}
          </>
        ) : (
          <div className="rounded-2xl border border-dashed border-paper-border bg-surface py-16 px-6 text-center max-w-xl mx-auto">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-400 mb-2">
              Archive Empty
            </p>
            <h2 className="font-serif text-2xl font-medium text-ink-950 mb-3">
              {emptyTitle}
            </h2>
            <p className="text-sm text-ink-600 leading-relaxed">{emptyMessage}</p>
          </div>
        )}
      </Section>
    </>
  );
}
