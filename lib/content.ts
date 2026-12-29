import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { BlogPost } from './types';

type ContentType = 'blog' | 'research' | 'worklog';

const CONTENT_DIRS: Record<ContentType, string> = {
  blog: path.join(process.cwd(), 'content/blog'),
  research: path.join(process.cwd(), 'content/research'),
  worklog: path.join(process.cwd(), 'content/worklog'),
};

const DEFAULT_PER_PAGE = 9;

function calculateReadingTime(content: string): number {
  const textContent = content
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`[^`]*`/g, '')
    .replace(/<[^>]*>/g, '');
  const wordsPerMinute = 200;
  const words = textContent.trim().split(/\s+/).length;
  return Math.ceil(words / wordsPerMinute);
}

export function getAllContent<T extends BlogPost>(type: ContentType): T[] {
  const directory = CONTENT_DIRS[type];

  if (!fs.existsSync(directory)) {
    return [];
  }

  const fileNames = fs.readdirSync(directory);
  const isProduction = process.env.NODE_ENV === 'production';

  const allContent = fileNames
    .filter((fileName) => fileName.endsWith('.mdx'))
    .map((fileName) => {
      const slug = fileName.replace(/\.mdx$/, '');
      const fullPath = path.join(directory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data, content } = matter(fileContents);

      return {
        slug,
        title: data.title,
        date: data.date,
        excerpt: data.excerpt,
        content,
        tags: data.tags || [],
        readingTime: calculateReadingTime(content),
        author: data.author || 'Aniruddha Chattopadhyay',
        coverImage: data.coverImage,
        lastUpdated: data.lastUpdated,
        draft: data.draft || false,
        // Research log specific fields
        ...(data.status && { status: data.status }),
        ...(data.topic && { topic: data.topic }),
      } as T;
    })
    .filter((item) => !isProduction || !item.draft);

  return allContent.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPaginatedContent<T extends BlogPost>(
  type: ContentType,
  page: number = 1,
  perPage: number = DEFAULT_PER_PAGE
): {
  posts: T[];
  totalPages: number;
  currentPage: number;
  totalPosts: number;
} {
  const allContent = getAllContent<T>(type);
  const totalPosts = allContent.length;
  const totalPages = Math.ceil(totalPosts / perPage);
  const currentPage = Math.max(1, Math.min(page, totalPages || 1));

  const startIndex = (currentPage - 1) * perPage;
  const posts = allContent.slice(startIndex, startIndex + perPage);

  return { posts, totalPages, currentPage, totalPosts };
}

export function getContentBySlug<T extends BlogPost>(
  type: ContentType,
  slug: string
): T | null {
  const directory = CONTENT_DIRS[type];

  try {
    const fullPath = path.join(directory, `${slug}.mdx`);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    const isProduction = process.env.NODE_ENV === 'production';
    if (isProduction && data.draft) {
      return null;
    }

    return {
      slug,
      title: data.title,
      date: data.date,
      excerpt: data.excerpt,
      content,
      tags: data.tags || [],
      readingTime: calculateReadingTime(content),
      author: data.author || 'Aniruddha Chattopadhyay',
      coverImage: data.coverImage,
      lastUpdated: data.lastUpdated,
      draft: data.draft || false,
      ...(data.status && { status: data.status }),
      ...(data.topic && { topic: data.topic }),
    } as T;
  } catch {
    return null;
  }
}

export function getAllContentTags(type: ContentType): string[] {
  const content = getAllContent(type);
  const tags = new Set<string>();
  content.forEach((item) => {
    item.tags.forEach((tag) => tags.add(tag));
  });
  return Array.from(tags).sort();
}
