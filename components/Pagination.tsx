'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  basePath: string;
}

export function Pagination({ currentPage, totalPages, basePath }: PaginationProps) {
  if (totalPages <= 1) return null;

  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const showEllipsis = totalPages > 7;

    if (!showEllipsis) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push('...');
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      for (let i = start; i <= end; i++) {
        if (!pages.includes(i)) pages.push(i);
      }
      if (currentPage < totalPages - 2) pages.push('...');
      if (!pages.includes(totalPages)) pages.push(totalPages);
    }
    return pages;
  };

  const getPageUrl = (page: number) => (page === 1 ? basePath : `${basePath}?page=${page}`);

  return (
    <nav className="flex items-center justify-center gap-2 mt-12" aria-label="Pagination">
      <Link
        href={getPageUrl(Math.max(1, currentPage - 1))}
        className={cn(
          'flex items-center gap-1 px-3 py-2 rounded-lg font-mono text-xs border transition-colors',
          currentPage === 1
            ? 'text-ink-400 border-paper-border pointer-events-none'
            : 'text-ink-800 border-paper-border bg-surface hover:border-ink-900/40'
        )}
        aria-disabled={currentPage === 1}
      >
        <ChevronLeft className="h-4 w-4" />
        <span className="hidden sm:inline">Previous</span>
      </Link>

      <div className="flex items-center gap-1">
        {getPageNumbers().map((page, index) =>
          typeof page === 'number' ? (
            <Link
              key={page}
              href={getPageUrl(page)}
              className={cn(
                'min-w-[38px] h-9 flex items-center justify-center rounded-lg font-mono text-xs border transition-colors',
                currentPage === page
                  ? 'bg-ink-950 text-paper border-ink-950'
                  : 'bg-surface text-ink-700 border-paper-border hover:border-ink-900/40'
              )}
              aria-current={currentPage === page ? 'page' : undefined}
            >
              {page}
            </Link>
          ) : (
            <span
              key={`ellipsis-${index}`}
              className="min-w-[38px] h-9 flex items-center justify-center font-mono text-xs text-ink-400"
            >
              {page}
            </span>
          )
        )}
      </div>

      <Link
        href={getPageUrl(Math.min(totalPages, currentPage + 1))}
        className={cn(
          'flex items-center gap-1 px-3 py-2 rounded-lg font-mono text-xs border transition-colors',
          currentPage === totalPages
            ? 'text-ink-400 border-paper-border pointer-events-none'
            : 'text-ink-800 border-paper-border bg-surface hover:border-ink-900/40'
        )}
        aria-disabled={currentPage === totalPages}
      >
        <span className="hidden sm:inline">Next</span>
        <ChevronRight className="h-4 w-4" />
      </Link>
    </nav>
  );
}
