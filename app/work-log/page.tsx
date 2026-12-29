import React from 'react';
import { PageHeader } from '@/components/PageHeader';
import { BlogClientWrapper } from '@/components/BlogClientWrapper';
import { getPaginatedContent, getAllContentTags } from '@/lib/content';
import { WorkLog } from '@/lib/types';

export const metadata = {
  title: 'Work Log',
  description: 'Weekly engineering notes on what I am building, debugging, and shipping.',
};

interface WorkLogPageProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function WorkLogPage({ searchParams }: WorkLogPageProps) {
  const params = await searchParams;
  const page = parseInt(params.page || '1', 10);

  const { posts, totalPages, currentPage, totalPosts } =
    getPaginatedContent<WorkLog>('worklog', page);
  const allTags = getAllContentTags('worklog');

  return (
    <>
      <PageHeader
        eyebrow="Writing · Work Log"
        title="Work Log"
        subtitle="Weekly engineering notes on production AI systems, debugging stories, and lessons learned while shipping."
        meta={
          totalPosts > 0 ? (
            <p className="font-mono text-xs text-ink-500">
              {totalPosts} {totalPosts === 1 ? 'entry' : 'entries'}
            </p>
          ) : undefined
        }
      />

      <BlogClientWrapper
        posts={posts}
        allTags={allTags}
        currentPage={currentPage}
        totalPages={totalPages}
        basePath="/work-log"
        emptyTitle="No work log entries published yet"
        emptyMessage="Weekly updates on production systems, experiments, and day-to-day engineering work will appear here."
      />
    </>
  );
}
