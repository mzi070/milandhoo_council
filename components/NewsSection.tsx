import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { newsItems, type NewsItem } from '@/data/news';
import { ScrollReveal } from './ScrollReveal';

function NewsCard({ item, locale }: { item: NewsItem; locale: string }) {
  const t = useTranslations('common');
  const titleKey = locale === 'dv' ? item.titleDv : item.titleEn;
  const excerptKey = locale === 'dv' ? item.excerptDv : item.excerptEn;
  const categoryKey = locale === 'dv' ? item.categoryDv : item.category;

  const date = new Date(item.date);
  const month = date.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
  const day = date.getDate();

  return (
    <article className="group relative bg-[--card] rounded-2xl border border-[--border] overflow-hidden card-lift h-full flex flex-col">
      {/* Accent top bar */}
      <div className="h-0.5 bg-gradient-to-r from-[#0c4a6e] via-[#059669] to-[#34d399]" />
      <div className="flex-1 p-6 flex flex-col">
        {/* Date + Category */}
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-[#0c4a6e]/[0.06] dark:bg-[#38bdf8]/10 flex flex-col items-center justify-center">
              <span className="text-[9px] font-bold text-[#0c4a6e] dark:text-[#38bdf8] leading-none">{month}</span>
              <span className="text-sm font-black text-[#0c4a6e] dark:text-[#38bdf8] leading-none">{day}</span>
            </div>
          </div>
          <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-[#059669]/10 text-[#059669] dark:bg-[#34d399]/15 dark:text-[#34d399]">
            {categoryKey}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-bold text-[--foreground] text-base leading-snug mb-2 group-hover:text-[#0c4a6e] dark:group-hover:text-[#34d399] transition-colors line-clamp-2">
          {titleKey}
        </h3>

        {/* Excerpt */}
        <p className="text-sm text-[--muted] leading-relaxed line-clamp-3 mb-5 flex-1">
          {excerptKey}
        </p>

        {/* Read more */}
        <Link
          href={`/${locale}/news/${item.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0c4a6e] dark:text-[#34d399] uppercase tracking-wider group-hover:gap-2.5 transition-all"
        >
          {t('read_more')}
          <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1">
            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
          </svg>
        </Link>
      </div>
    </article>
  );
}

export function NewsSection() {
  const t = useTranslations('sections.news');
  const locale = useLocale();

  return (
    <section id="news" className="py-24 bg-[--background]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-[11px] font-bold text-[--muted] uppercase tracking-[0.2em] mb-2">{t('title')}</p>
              <h2 className="text-2xl sm:text-3xl font-black text-[--foreground]">{t('title')}</h2>
              <div className="mt-3 w-10 h-0.5 rounded-full bg-gradient-to-r from-[#0c4a6e] to-[#059669]" />
            </div>
            <Link
              href={`/${locale}/news`}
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
          {newsItems.map((item, i) => (
            <ScrollReveal key={item.id} delay={i * 0.08}>
              <NewsCard item={item} locale={locale} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
