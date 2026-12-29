import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { ArrowLeft, Calendar, Clock, RefreshCw } from 'lucide-react';
import { Section } from '@/components/Section';
import { Button } from '@/components/Button';
import { getAllPosts, getPostBySlug } from '@/lib/mdx';
import { formatDate } from '@/lib/utils';
import { mdxComponents } from '@/components/mdx';
import { TableOfContents } from '@/components/mdx/TableOfContents';
import remarkGfm from 'remark-gfm';
import rehypePrismPlus from 'rehype-prism-plus';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return { title: 'Post Not Found' };
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
      images: post.coverImage ? [{ url: post.coverImage }] : [],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <section className="bg-ink-950 text-paper bg-ink-grid border-b border-white/10 py-14 md:py-18">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-ink-300 hover:text-white mb-7 transition-colors"
          >
            <ArrowLeft size={14} />
            Back to Blog
          </Link>

          <h1 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-white leading-[1.1] mb-6">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-ink-300 mb-5">
            <span className="inline-flex items-center gap-1.5">
              <Calendar size={14} />
              {formatDate(post.date)}
            </span>
            {post.lastUpdated && (
              <span className="inline-flex items-center gap-1.5">
                <RefreshCw size={14} />
                Updated {formatDate(post.lastUpdated)}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Clock size={14} />
              {post.readingTime} min read
            </span>
            <span>· {post.author}</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 rounded-md bg-white/10 border border-white/12 font-mono text-xs text-paper"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      <Section className="bg-paper">
        <div className="max-w-3xl mx-auto">
          {post.coverImage && (
            <div className="relative aspect-[2/1] w-full overflow-hidden rounded-xl border border-paper-border mb-10">
              <Image
                src={post.coverImage}
                alt={post.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          )}

          <TableOfContents content={post.content} />

          <article className="prose max-w-none">
            <MDXRemote
              source={post.content}
              components={mdxComponents}
              options={{
                mdxOptions: {
                  remarkPlugins: [remarkGfm],
                  rehypePlugins: [[rehypePrismPlus, { ignoreMissing: true }]],
                },
              }}
            />
          </article>

          {/* Author Footer */}
          <div className="mt-14 pt-8 border-t border-paper-border rounded-2xl bg-surface border p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-vermilion-600 mb-1">
                Written by
              </p>
              <h3 className="font-serif text-2xl font-medium text-ink-950 mb-1">
                Aniruddha Chattopadhyay
              </h3>
              <p className="text-sm text-ink-600 max-w-xl leading-relaxed">
                AI Systems Engineer &amp; Neurosymbolic AI Researcher (IIT Kharagpur), building
                Delta at PVX Partners and KonversAI at Mosaiq AI.
              </p>
            </div>
            <Link href="/about" className="shrink-0">
              <Button variant="outline" size="sm">
                About Me
              </Button>
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
