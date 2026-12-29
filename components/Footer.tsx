import React from 'react';
import Link from 'next/link';
import { Github, Linkedin, Mail, FileText, GraduationCap, ArrowUpRight } from 'lucide-react';
import { profile } from '@/lib/data';

const socialLinks = [
  { name: 'Google Scholar', href: profile.links.scholar, icon: GraduationCap },
  { name: 'GitHub', href: profile.links.github, icon: Github },
  { name: 'LinkedIn', href: profile.links.linkedin, icon: Linkedin },
  { name: 'Email', href: `mailto:${profile.email}`, icon: Mail },
  { name: 'Download CV', href: profile.links.cv, icon: FileText, download: true },
];

const footerGroups = [
  {
    title: 'Portfolio',
    links: [
      { name: 'Selected Work', href: '/projects' },
      { name: 'Delta (PVX Partners)', href: '/projects/delta' },
      { name: 'KonversAI (Mosaiq AI)', href: '/projects/konversai' },
      { name: 'Research & Papers', href: '/research' },
      { name: 'Experience', href: '/experience' },
    ],
  },
  {
    title: 'Writing & More',
    links: [
      { name: 'Blog', href: '/blog' },
      { name: 'Research Log', href: '/research-log' },
      { name: 'Work Log', href: '/work-log' },
      { name: 'Ventures', href: '/entrepreneurship' },
      { name: 'Awards & Hackathons', href: '/achievements' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { name: 'About', href: '/about' },
      { name: 'Contact', href: '/contact' },
      { name: 'Google Scholar', href: profile.links.scholar, external: true },
      { name: 'GitHub', href: profile.links.github, external: true },
      { name: 'LinkedIn', href: profile.links.linkedin, external: true },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-ink-950 text-paper border-t border-white/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Identity */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-vermilion-600 text-white font-serif text-sm font-semibold">
                AC
              </span>
              <span className="font-serif text-xl font-medium tracking-tight text-white">
                {profile.name}
              </span>
            </div>
            <p className="text-sm text-ink-300 leading-relaxed max-w-md mb-6">
              Senior AI Systems Engineer &amp; Neurosymbolic AI Researcher (IIT Kharagpur).
              Building production agentic systems (<span className="text-white">Delta</span>,{' '}
              <span className="text-white">KonversAI</span>) and researching reliable tool use,
              verifiable simulators, and knowledge-guided reasoning.
            </p>
            <div className="flex flex-wrap gap-2.5">
              {socialLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    download={item.download}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    aria-label={item.name}
                    title={item.name}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-ink-300 hover:text-white hover:border-vermilion-500 hover:bg-vermilion-600/20 transition-colors"
                  >
                    <Icon size={17} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {footerGroups.map((group) => (
              <div key={group.title}>
                <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-ink-400 mb-4">
                  {group.title}
                </h4>
                <ul className="space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.name}>
                      {'external' in link && link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-ink-300 hover:text-white transition-colors inline-flex items-center gap-1"
                        >
                          {link.name}
                          <ArrowUpRight size={13} className="opacity-60" />
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-sm text-ink-300 hover:text-white transition-colors"
                        >
                          {link.name}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom line */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ink-400 font-mono">
          <p>&copy; {new Date().getFullYear()} {profile.name}</p>
          <p>
            <a
              href={`mailto:${profile.email}`}
              className="hover:text-white transition-colors"
            >
              {profile.email}
            </a>{' '}
            · Built with Next.js &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
