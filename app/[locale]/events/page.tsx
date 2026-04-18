import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { events } from '@/data/events';
import { ScrollReveal } from '@/components/ScrollReveal';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'sections.events' });
  return { title: t('title') };
}

export default function EventsPage() {
  const t = useTranslations('sections.events');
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
          </ScrollReveal>
        </div>
      </section>

      {/* Events list */}
      <section className="py-24 bg-[--background]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-5">
            {events.map((item, i) => {
              const title = locale === 'dv' ? item.titleDv : item.titleEn;
              const description = locale === 'dv' ? item.descriptionDv : item.descriptionEn;
              const location = locale === 'dv' ? item.locationDv : item.location;

              const date = new Date(item.date);
              const endDate = item.endDate ? new Date(item.endDate) : null;
              const month = date.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
              const day = date.getDate();
              const year = date.getFullYear();

              const dateRange = endDate
                ? `${date.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })} – ${endDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}`
                : date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

              return (
                <ScrollReveal key={item.id} delay={i * 0.08}>
                  <article className="group flex gap-0 rounded-2xl border border-[--border] bg-[--card] overflow-hidden card-lift">
                    {/* Date block */}
                    <div className="flex-none w-24 bg-gradient-to-b from-[#0c4a6e] to-[#0369a1] flex flex-col items-center justify-center py-8 px-3">
                      <span className="text-[10px] font-bold text-[#34d399] uppercase tracking-wider">{month}</span>
                      <span className="text-4xl font-black text-white leading-none my-1">{day}</span>
                      <span className="text-[10px] text-white/50">{year}</span>
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-6">
                      <h2 className="font-bold text-[--foreground] text-lg leading-snug mb-2 group-hover:text-[#0c4a6e] dark:group-hover:text-[#34d399] transition-colors">
                        {title}
                      </h2>
                      <p className="text-sm text-[--muted] leading-relaxed mb-4">{description}</p>

                      <div className="flex flex-wrap gap-4 text-xs text-[--muted]">
                        <span className="inline-flex items-center gap-1.5">
                          <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5 text-[#0c4a6e] dark:text-[#34d399]">
                            <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                          </svg>
                          {dateRange}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5 text-[#dc2626]">
                            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                          </svg>
                          {location}
                        </span>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
