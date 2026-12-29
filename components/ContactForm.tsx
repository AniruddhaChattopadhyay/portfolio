'use client';

import React, { useState } from 'react';
import { Button } from './Button';
import { Card } from './Card';
import { Mail, User, MessageSquare, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { profile } from '@/lib/data';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setErrors({});
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const inputBase =
    'w-full px-4 py-3 rounded-lg bg-paper border text-sm text-ink-950 placeholder:text-ink-400 focus:outline-none focus:ring-2 focus:ring-vermilion-500/30 focus:border-vermilion-600 transition-colors';

  return (
    <Card className="p-6 sm:p-8">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="name"
              className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-ink-600 mb-2"
            >
              <User size={13} />
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`${inputBase} ${errors.name ? 'border-red-500' : 'border-paper-border'}`}
              placeholder="Your name"
            />
            {errors.name && <p className="mt-1.5 text-xs text-red-600">{errors.name}</p>}
          </div>

          <div>
            <label
              htmlFor="email"
              className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-ink-600 mb-2"
            >
              <Mail size={13} />
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`${inputBase} ${errors.email ? 'border-red-500' : 'border-paper-border'}`}
              placeholder="you@domain.com"
            />
            {errors.email && <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>}
          </div>
        </div>

        <div>
          <label
            htmlFor="subject"
            className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-ink-600 mb-2"
          >
            <MessageSquare size={13} />
            Subject
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            className={`${inputBase} ${errors.subject ? 'border-red-500' : 'border-paper-border'}`}
            placeholder="Research collaboration, AI systems, or saying hello"
          />
          {errors.subject && <p className="mt-1.5 text-xs text-red-600">{errors.subject}</p>}
        </div>

        <div>
          <label
            htmlFor="message"
            className="block font-mono text-xs uppercase tracking-wider text-ink-600 mb-2"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={5}
            className={`${inputBase} resize-none ${errors.message ? 'border-red-500' : 'border-paper-border'}`}
            placeholder="Share a bit of context on what you're working on..."
          />
          {errors.message && <p className="mt-1.5 text-xs text-red-600">{errors.message}</p>}
        </div>

        <Button type="submit" variant="primary" size="lg" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? (
            'Sending message...'
          ) : (
            <>
              <span>Send Message</span>
              <Send size={15} />
            </>
          )}
        </Button>

        {submitStatus === 'success' && (
          <div className="flex items-start gap-2.5 p-4 rounded-lg bg-teal-50 border border-teal-100 text-sm text-teal-700">
            <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
            <span>Message delivered — thank you for reaching out. I&apos;ll reply soon.</span>
          </div>
        )}

        {submitStatus === 'error' && (
          <div className="flex items-start gap-2.5 p-4 rounded-lg bg-vermilion-50 border border-vermilion-200 text-sm text-vermilion-700">
            <AlertCircle size={18} className="shrink-0 mt-0.5" />
            <span>
              Could not deliver via the form right now. Please email me directly at{' '}
              <a href={`mailto:${profile.email}`} className="underline font-medium">
                {profile.email}
              </a>
              .
            </span>
          </div>
        )}
      </form>
    </Card>
  );
}
