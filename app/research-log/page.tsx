import React from 'react';
import { PageHeader } from '@/components/PageHeader';
import { BlogClientWrapper } from '@/components/BlogClientWrapper';
import { getPaginatedContent, getAllContentTags } from '@/lib/content';
import { ResearchLog } from '@/lib/types';

export const metadata = {
  title: 'Research Log',
  description: 'Ongoing experiments, ablations, and working notes from neurosymbolic AI and LLM agent research.',
};

interface ResearchLogPageProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function ResearchLogPage({ searchParams }: ResearchLogPageProps) {
  const params = await searchParams;
  const page = parseInt(params.page || '1', 10);

  const { posts, totalPages, currentPage, totalPosts } =
    getPaginatedContent<ResearchLog>('research', page);
  const allTags = getAllContentTags('research');

  return (
    <>
      <PageHeader
        eyebrow="Writing · Research Log"
        title="Research Log"
        subtitle="Working lab notes, experimental hypotheses, ablations, and open questions from ongoing research."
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
        basePath="/research-log"
        emptyTitle="No research logs published yet"
        emptyMessage="Research notes and experimental ablations will appear here as I publish ongoing investigations."
        showStatus
      />
    </>
  );
}
