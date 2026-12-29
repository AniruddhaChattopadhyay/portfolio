import React from 'react';
import {
  ArrowUpRight,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { Section } from '@/components/Section';
import { ContactForm } from '@/components/ContactForm';
import { CopyEmailButton } from '@/components/CopyEmailButton';
import { Button } from '@/components/Button';
import { profile } from '@/lib/data';

export const metadata = {
  title: 'Contact',
  description:
    'Get in touch with Aniruddha Chattopadhyay regarding AI systems engineering, neurosymbolic AI research collaborations, or advisory.',
};

const channels = [
  {
    icon: GraduationCap,
    label: 'Google Scholar',
    value: 'Publications & Citations',
    href: profile.links.scholar,
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/AniruddhaChattopadhyay',
    href: profile.links.github,
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/aniruddha-chattopadhyay',
    href: profile.links.linkedin,
  },
  {
    icon: Mail,
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let’s start a conversation"
        subtitle="Whether you’re working on neurosymbolic AI research, reliable LLM agent architectures, PhD / research collaborations, or hard production AI systems — I’d love to hear from you."
      />

      <Section className="bg-paper">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-paper-border bg-surface p-6">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-vermilion-600 mb-2">
                Direct Email
              </p>
              <p className="text-sm text-ink-600 mb-4 leading-relaxed">
                Fastest way to reach me for research collaborations, technical discussions, or
                speaking/advisory inquiries.
              </p>
              <CopyEmailButton email={profile.email} variant="light" className="w-full justify-center" />
            </div>

            <div className="rounded-xl border border-paper-border bg-surface divide-y divide-paper-border overflow-hidden">
              {channels.map((ch) => {
                const Icon = ch.icon;
                return (
                  <a
                    key={ch.label}
                    href={ch.href}
                    target={ch.href.startsWith('http') ? '_blank' : undefined}
                    rel={ch.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex items-center justify-between gap-3 p-4 hover:bg-paper transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-paper-muted text-ink-800 group-hover:bg-vermilion-50 group-hover:text-vermilion-600 transition-colors">
                        <Icon size={17} />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-ink-500">
                          {ch.label}
                        </p>
                        <p className="text-sm font-medium text-ink-950 truncate">{ch.value}</p>
                      </div>
                    </div>
                    <ArrowUpRight
                      size={15}
                      className="text-ink-400 group-hover:text-vermilion-600 shrink-0 transition-colors"
                    />
                  </a>
                );
              })}
            </div>

            <div className="rounded-xl border border-paper-border bg-paper-muted/70 p-6 flex items-center justify-between gap-4">
              <div>
                <p className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-600 mb-1">
                  <MapPin size={13} />
                  {profile.location}
                </p>
                <p className="text-xs text-ink-500">Updated Curriculum Vitae (PDF)</p>
              </div>
              <a href={profile.links.cv} download>
                <Button variant="primary" size="sm">
                  <Download size={14} />
                  CV
                </Button>
              </a>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </Section>
    </>
  );
}
