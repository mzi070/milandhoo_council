import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { ScrollReveal } from '@/components/ScrollReveal';
import { IslandMap } from '@/components/IslandMap';
import { ContactForm } from '@/components/ContactForm';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'contact' });
  return { title: t('title') };
}

export default function ContactPage() {
  const t = useTranslations('contact');
  const tNav = useTranslations('nav');
  const locale = useLocale();

  return (
    <>
      {/* Hero */}
      <section className="relative bg-[#070e1c] text-white py-24 overflow-hidden">
        <div className="absolute inset-0 mesh-gradient opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#070e1c]/80" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex items-center gap-2 text-xs font-medium text-[#34d399]/70 mb-4 uppercase tracking-wider">
              <Link href={`/${locale}`} className="hover:text-white transition-colors">
                {tNav('home')}
              </Link>
              <span className="text-white/20">/</span>
              <span className="text-white/50">{t('title')}</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight">{t('title')}</h1>
            <p className="text-base text-white/50 mt-3 max-w-xl">{t('subtitle')}</p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-24 bg-[--background]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Form — 3 cols */}
            <div className="lg:col-span-3">
              <ScrollReveal>
                <h2 className="text-xl font-bold text-[--foreground] mb-6">{t('form.title')}</h2>
                <ContactForm />
              </ScrollReveal>
            </div>

            {/* Info + Map — 2 cols */}
            <div className="lg:col-span-2 space-y-8">
              <ScrollReveal delay={0.1}>
                <h2 className="text-xl font-bold text-[--foreground] mb-4">{t('info.title')}</h2>
                <address className="not-italic space-y-4 text-sm text-[--muted]">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 w-8 h-8 rounded-lg bg-[#0c4a6e]/[0.06] dark:bg-[#38bdf8]/10 flex items-center justify-center shrink-0">
                      <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-[#0c4a6e] dark:text-[#34d399]">
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[--foreground] uppercase tracking-wider mb-0.5">{t('info.address_label')}</p>
                      <p>{t('info.address')}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 w-8 h-8 rounded-lg bg-[#0c4a6e]/[0.06] dark:bg-[#38bdf8]/10 flex items-center justify-center shrink-0">
                      <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-[#0c4a6e] dark:text-[#34d399]">
                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[--foreground] uppercase tracking-wider mb-0.5">{t('info.phone_label')}</p>
                      <a href={`tel:${t('info.phone')}`} className="hover:text-[#0c4a6e] dark:hover:text-[#34d399] transition-colors">
                        {t('info.phone')}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 w-8 h-8 rounded-lg bg-[#0c4a6e]/[0.06] dark:bg-[#38bdf8]/10 flex items-center justify-center shrink-0">
                      <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-[#0c4a6e] dark:text-[#34d399]">
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[--foreground] uppercase tracking-wider mb-0.5">{t('info.email_label')}</p>
                      <a href={`mailto:${t('info.email')}`} className="hover:text-[#0c4a6e] dark:hover:text-[#34d399] transition-colors">
                        {t('info.email')}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 w-8 h-8 rounded-lg bg-[#0c4a6e]/[0.06] dark:bg-[#38bdf8]/10 flex items-center justify-center shrink-0">
                      <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-[#0c4a6e] dark:text-[#34d399]">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[--foreground] uppercase tracking-wider mb-0.5">{t('info.hours_label')}</p>
                      <p>{t('info.hours')}</p>
                    </div>
                  </div>
                </address>
              </ScrollReveal>

              {/* Leaflet Map */}
              <ScrollReveal delay={0.15}>
                <IslandMap />
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
