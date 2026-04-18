import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { events, type EventItem } from '@/data/events';
import { ScrollReveal } from './ScrollReveal';

function EventCard({ item, locale }: { item: EventItem; locale: string }) {
  const t = useTranslations('common');
  const title = locale === 'dv' ? item.titleDv : item.titleEn;
  const description = locale === 'dv' ? item.descriptionDv : item.descriptionEn;
  const location = locale === 'dv' ? item.locationDv : item.location;

  const date = new Date(item.date);
  const month = date.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
  const day = date.getDate();

  return (
    <article className="group relative bg-[--card] rounded-2xl border border-[--border] overflow-hidden card-lift h-full flex">
      {/* Date block */}
      <div className="flex-none w-20 bg-gradient-to-b from-[#0c4a6e] to-[#0369a1] flex flex-col items-center justify-center py-6 px-3">
        <span className="text-[10px] font-bold text-[#34d399] uppercase tracking-wider">{month}</span>
        <span className="text-3xl font-black text-white leading-none mt-1">{day}</span>
      </div>

      <div className="flex-1 p-5 flex flex-col">
        <h3 className="font-bold text-[--foreground] text-sm leading-snug mb-1.5 group-hover:text-[#0c4a6e] dark:group-hover:text-[#34d399] transition-colors line-clamp-2">
          {title}
        </h3>
        <p className="text-xs text-[--muted] mb-3 line-clamp-2 flex-1">{description}</p>

        <div className="flex items-center gap-1.5 text-xs text-[--muted]">
          <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5 text-[#dc2626] shrink-0">
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
          <span className="truncate">{location}</span>
        </div>

        <Link
          href={`/${locale}/events/${item.slug}`}
          className="inline-flex items-center gap-1 mt-3 text-xs font-bold text-[#0c4a6e] dark:text-[#34d399] uppercase tracking-wider group-hover:gap-2 transition-all"
        >
          {t('read_more')}
          <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
          </svg>
        </Link>
      </div>
    </article>
  );
}

export function EventsSection() {
  const t = useTranslations('sections.events');
  const locale = useLocale();

  return (
    <section id="events" className="py-24 bg-[--surface]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-[11px] font-bold text-[--muted] uppercase tracking-[0.2em] mb-2">{t('title')}</p>
              <h2 className="text-2xl sm:text-3xl font-black text-[--foreground]">{t('title')}</h2>
              <div className="mt-3 w-10 h-0.5 rounded-full bg-gradient-to-r from-[#dc2626] to-[#f87171]" />
            </div>
            <Link
              href={`/${locale}/events`}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-[#0c4a6e] dark:text-[#34d399] uppercase tracking-wider hover:gap-2.5 transition-all"
            >
              {t('viewAll')}
              <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-5">
          {events.map((item, i) => (
            <ScrollReveal key={item.id} delay={i * 0.08}>
              <EventCard item={item} locale={locale} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
