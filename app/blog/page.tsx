import React from 'react';
import { PageHeader } from '@/components/PageHeader';
import { BlogClientWrapper } from '@/components/BlogClientWrapper';
import { getPaginatedPosts, getAllTags } from '@/lib/mdx';

export const metadata = {
  title: 'Blog',
  description: 'Long-form writing on production AI systems, RAG, LLM evaluation, and neurosymbolic research.',
};

interface BlogPageProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const params = await searchParams;
  const page = parseInt(params.page || '1', 10);

  const { posts, totalPages, currentPage, totalPosts } = getPaginatedPosts(page);
  const allTags = getAllTags();

  return (
    <>
      <PageHeader
        eyebrow="Writing · Blog"
        title="Essays & Technical Deep Dives"
        subtitle="Notes on building reliable LLM systems, hybrid retrieval, agent evaluation, and lessons from research."
        meta={
          totalPosts > 0 ? (
            <p className="font-mono text-xs text-ink-500">
              {totalPosts} {totalPosts === 1 ? 'article' : 'articles'} published
            </p>
          ) : undefined
        }
      />

      <BlogClientWrapper
        posts={posts}
        allTags={allTags}
        currentPage={currentPage}
        totalPages={totalPages}
      />
    </>
  );
}
