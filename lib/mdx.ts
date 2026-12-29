import { getAllContent, getPaginatedContent, getContentBySlug, getAllContentTags } from './content';
import { BlogPost } from './types';

export const POSTS_PER_PAGE = 9;

export function getAllPosts(): BlogPost[] {
  return getAllContent<BlogPost>('blog');
}

export function getPaginatedPosts(page: number = 1) {
  return getPaginatedContent<BlogPost>('blog', page, POSTS_PER_PAGE);
}

export function getPostBySlug(slug: string): BlogPost | null {
  return getContentBySlug<BlogPost>('blog', slug);
}

export function getAllTags(): string[] {
  return getAllContentTags('blog');
}
