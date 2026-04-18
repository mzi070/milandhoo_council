import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { announcements, type Announcement } from '@/data/announcements';
import { ScrollReveal } from './ScrollReveal';

const typeIcon: Record<Announcement['type'], React.ReactNode> = {
  bid: (
    <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
      <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
      <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
    </svg>
  ),
  job: (
    <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
      <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm-2 8.755V12a1 1 0 012 0v1.755A22.92 22.92 0 0010 14c.68 0 1.352-.028 2.014-.082V12a1 1 0 112 0v1.673A22.93 22.93 0 0018 12.245V16a2 2 0 01-2 2H4a2 2 0 01-2-2v-3.755c1.278.393 2.617.65 4 .755z" clipRule="evenodd" />
    </svg>
  ),
  general: (
    <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
      <path fillRule="evenodd" d="M18 3a1 1 0 00-1.447-.894L8.763 6H5a3 3 0 000 6h.28l1.771 5.316A1 1 0 008 18h1a1 1 0 001-1v-4.382l6.553 3.276A1 1 0 0018 15V3z" clipRule="evenodd" />
    </svg>
  ),
};

const typeColor: Record<Announcement['type'], string> = {
  bid: 'bg-amber-500/10 text-amber-600 dark:bg-amber-400/15 dark:text-amber-400',
  job: 'bg-sky-500/10 text-sky-600 dark:bg-sky-400/15 dark:text-sky-400',
  general: 'bg-violet-500/10 text-violet-600 dark:bg-violet-400/15 dark:text-violet-400',
};

const statusDot: Record<Announcement['status'], string> = {
  open: 'bg-[#059669]',
  closed: 'bg-slate-400 dark:bg-slate-600',
};

function AnnouncementRow({ item, locale }: { item: Announcement; locale: string }) {
  const t = useTranslations('common');
  const title = locale === 'dv' ? item.titleDv : item.titleEn;
  const typeLabelKey = `type_${item.type}` as const;
  const statusLabelKey = `status_${item.status}` as const;

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

  return (
    <li>
      <Link
        href={`/${locale}/announcements/${item.slug}`}
        className="group flex items-center gap-4 py-4 px-5 -mx-5 rounded-xl hover:bg-[--surface] dark:hover:bg-white/[0.03] transition-colors"
      >
        {/* Type icon */}
        <div className={`shrink-0 w-9 h-9 rounded-lg flex items-center justify-center ${typeColor[item.type]}`}>
          {typeIcon[item.type]}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span className={`w-1.5 h-1.5 rounded-full ${statusDot[item.status]}`} />
            <span className="text-[10px] font-bold uppercase tracking-wider text-[--muted]">
              {t(typeLabelKey)} · {t(statusLabelKey)}
            </span>
          </div>
          <p className="font-semibold text-sm text-[--foreground] truncate group-hover:text-[#0c4a6e] dark:group-hover:text-[#34d399] transition-colors">
            {title}
          </p>
          <p className="text-[11px] text-[--muted] mt-0.5">
            {formatDate(item.dateOpen)} → {item.dateClosed ? formatDate(item.dateClosed) : t('ongoing')}
          </p>
        </div>

        {/* Arrow */}
        <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 shrink-0 text-[--muted] opacity-0 group-hover:opacity-100 transition-opacity">
          <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
        </svg>
      </Link>
    </li>
  );
}

export function AnnouncementsSection() {
  const t = useTranslations('sections.announcements');
  const locale = useLocale();

  return (
    <section id="announcements" className="py-24 bg-[--background]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-[11px] font-bold text-[--muted] uppercase tracking-[0.2em] mb-2">{t('title')}</p>
              <h2 className="text-2xl sm:text-3xl font-black text-[--foreground]">{t('title')}</h2>
              <div className="mt-3 w-10 h-0.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500" />
            </div>
            <Link
              href={`/${locale}/announcements`}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-[#0c4a6e] dark:text-[#34d399] uppercase tracking-wider hover:gap-2.5 transition-all"
            >
              {t('viewAll')}
              <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            </Link>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="bg-[--card] rounded-2xl border border-[--border] px-5 py-2 shadow-sm">
            <ul className="divide-y divide-[--border]">
              {announcements.map((item) => (
                <AnnouncementRow key={item.id} item={item} locale={locale} />
              ))}
            </ul>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
