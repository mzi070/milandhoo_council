'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

export function ContactForm() {
  const t = useTranslations('contact.form');
  const [status, setStatus] = useState<'idle' | 'submitted'>('idle');
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Client-side only — no backend; just show success
    setStatus('submitted');
  };

  if (status === 'submitted') {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-center rounded-2xl bg-[#059669]/10 border border-[#059669]/20 p-8">
        <svg viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth={2} className="w-12 h-12 mb-4">
          <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
        <h3 className="text-lg font-bold text-[--foreground]">Message Sent!</h3>
        <p className="text-sm text-[--muted] mt-1">We will get back to you soon.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-[--foreground] mb-1.5">
            {t('name')}
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={values.name}
            onChange={handleChange}
            placeholder={t('name_placeholder')}
            className="w-full rounded-xl border border-[--border] bg-[--card] px-4 py-2.5 text-sm text-[--foreground] placeholder:text-[--muted] focus:outline-none focus:ring-2 focus:ring-[#0c4a6e]/30 focus:border-[#0c4a6e]/50 transition"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-[--foreground] mb-1.5">
            {t('email')}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={values.email}
            onChange={handleChange}
            placeholder={t('email_placeholder')}
            className="w-full rounded-xl border border-[--border] bg-[--card] px-4 py-2.5 text-sm text-[--foreground] placeholder:text-[--muted] focus:outline-none focus:ring-2 focus:ring-[#0c4a6e]/30 focus:border-[#0c4a6e]/50 transition"
          />
        </div>
      </div>
      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-[--foreground] mb-1.5">
          {t('subject')}
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          required
          value={values.subject}
          onChange={handleChange}
          placeholder={t('subject_placeholder')}
          className="w-full rounded-xl border border-[--border] bg-[--card] px-4 py-2.5 text-sm text-[--foreground] placeholder:text-[--muted] focus:outline-none focus:ring-2 focus:ring-[#0c4a6e]/30 focus:border-[#0c4a6e]/50 transition"
        />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-[--foreground] mb-1.5">
          {t('message')}
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          value={values.message}
          onChange={handleChange}
          placeholder={t('message_placeholder')}
          className="w-full rounded-xl border border-[--border] bg-[--card] px-4 py-2.5 text-sm text-[--foreground] placeholder:text-[--muted] focus:outline-none focus:ring-2 focus:ring-[#0c4a6e]/30 focus:border-[#0c4a6e]/50 transition resize-none"
        />
      </div>
      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-xl bg-[#0c4a6e] hover:bg-[#082f49] text-white font-semibold text-sm transition-all duration-300 shadow-lg shadow-[#0c4a6e]/20 hover:shadow-xl hover:shadow-[#0c4a6e]/30 hover:-translate-y-0.5"
      >
        {t('submit')}
        <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
          <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
        </svg>
      </button>
    </form>
  );
}
