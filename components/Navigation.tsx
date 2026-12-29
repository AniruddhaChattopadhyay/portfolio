'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown, Download } from 'lucide-react';
import { cn } from '@/lib/utils';
import { profile } from '@/lib/data';

interface NavItem {
  name: string;
  href: string;
}

interface NavItemWithChildren {
  name: string;
  children: NavItem[];
}

type NavEntry = NavItem | NavItemWithChildren;

function isDropdown(entry: NavEntry): entry is NavItemWithChildren {
  return 'children' in entry;
}

const navItems: NavEntry[] = [
  { name: 'Work', href: '/projects' },
  { name: 'Research', href: '/research' },
  { name: 'Experience', href: '/experience' },
  { name: 'Ventures', href: '/entrepreneurship' },
  { name: 'Awards', href: '/achievements' },
  {
    name: 'Writing',
    children: [
      { name: 'Blog', href: '/blog' },
      { name: 'Research Log', href: '/research-log' },
      { name: 'Work Log', href: '/work-log' },
    ],
  },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

export function Navigation() {
  const [openMenuPath, setOpenMenuPath] = useState<string | null>(null);
  const [openDropdownPath, setOpenDropdownPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isOpen = openMenuPath === pathname;
  const dropdownOpen = openDropdownPath === pathname;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setProgress(docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpenDropdownPath(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const writingPaths = ['/blog', '/research-log', '/work-log'];
  const isWritingActive = writingPaths.some((p) => pathname.startsWith(p));

  const isRouteActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-200',
        scrolled
          ? 'bg-paper/92 backdrop-blur-md border-b border-paper-border shadow-[0_1px_16px_-8px_rgba(14,16,20,0.12)]'
          : 'bg-paper/80 backdrop-blur-sm border-b border-paper-border/60'
      )}
    >
      {/* Reading progress hairline */}
      <div
        className="absolute top-0 left-0 h-[2px] bg-vermilion-600 transition-[width] duration-100"
        style={{ width: `${progress}%` }}
      />

      <nav className="max-w-6xl mx-auto px-5 sm:px-8" aria-label="Main navigation">
        <div className="flex items-center justify-between h-[68px]">
          {/* Wordmark */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 text-ink-950 hover:text-vermilion-600 transition-colors"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-ink-950 text-paper font-serif text-sm font-semibold tracking-tight group-hover:bg-vermilion-600 transition-colors">
              AC
            </span>
            <span className="font-serif text-lg font-medium tracking-tight hidden sm:inline">
              Aniruddha Chattopadhyay
            </span>
            <span className="font-serif text-lg font-medium tracking-tight sm:hidden">
              Aniruddha
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) =>
              isDropdown(item) ? (
                <div key={item.name} className="relative" ref={dropdownRef}>
                  <button
                    type="button"
                    onClick={() => setOpenDropdownPath(dropdownOpen ? null : pathname)}
                    aria-expanded={dropdownOpen}
                    className={cn(
                      'px-3 py-1.5 rounded-md text-sm font-medium transition-colors inline-flex items-center gap-1 cursor-pointer',
                      isWritingActive
                        ? 'text-vermilion-700 bg-vermilion-50'
                        : 'text-ink-700 hover:text-ink-950 hover:bg-paper-muted'
                    )}
                  >
                    {item.name}
                    <ChevronDown
                      size={14}
                      className={cn(
                        'transition-transform duration-150',
                        dropdownOpen && 'rotate-180'
                      )}
                    />
                  </button>
                  {dropdownOpen && (
                    <div className="absolute top-full right-0 mt-2 w-48 bg-surface rounded-xl shadow-lg border border-paper-border py-1.5 z-50">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={cn(
                            'block px-4 py-2 text-sm transition-colors',
                            pathname.startsWith(child.href)
                              ? 'text-vermilion-700 bg-vermilion-50 font-medium'
                              : 'text-ink-700 hover:text-ink-950 hover:bg-paper-muted'
                          )}
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'px-3 py-1.5 rounded-md text-sm font-medium transition-colors',
                    isRouteActive(item.href)
                      ? 'text-vermilion-700 bg-vermilion-50'
                      : 'text-ink-700 hover:text-ink-950 hover:bg-paper-muted'
                  )}
                >
                  {item.name}
                </Link>
              )
            )}

            <a
              href={profile.links.cv}
              download
              className="ml-2 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-ink-950 text-paper text-xs font-mono uppercase tracking-wider hover:bg-vermilion-600 transition-colors"
            >
              <Download size={13} />
              CV
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={profile.links.cv}
              download
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-ink-950 text-paper text-xs font-mono uppercase tracking-wider"
            >
              <Download size={12} />
              CV
            </a>
            <button
              type="button"
              onClick={() => setOpenMenuPath(isOpen ? null : pathname)}
              className="p-2 rounded-md text-ink-800 hover:bg-paper-muted transition-colors"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-paper border-t border-paper-border shadow-lg">
          <div className="max-w-6xl mx-auto px-5 py-4 space-y-1">
            <Link
              href="/"
              className={cn(
                'block px-3 py-2 rounded-md text-base font-medium',
                pathname === '/'
                  ? 'text-vermilion-700 bg-vermilion-50'
                  : 'text-ink-800 hover:bg-paper-muted'
              )}
            >
              Home
            </Link>
            {navItems.map((item) =>
              isDropdown(item) ? (
                <div key={item.name} className="pt-2">
                  <div className="px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-500">
                    {item.name}
                  </div>
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className={cn(
                        'block pl-6 pr-3 py-2 rounded-md text-base font-medium',
                        pathname.startsWith(child.href)
                          ? 'text-vermilion-700 bg-vermilion-50'
                          : 'text-ink-800 hover:bg-paper-muted'
                      )}
                    >
                      {child.name}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'block px-3 py-2 rounded-md text-base font-medium',
                    isRouteActive(item.href)
                      ? 'text-vermilion-700 bg-vermilion-50'
                      : 'text-ink-800 hover:bg-paper-muted'
                  )}
                >
                  {item.name}
                </Link>
              )
            )}
          </div>
        </div>
      )}
    </header>
  );
}
