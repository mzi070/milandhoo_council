import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { ScrollReveal } from '@/components/ScrollReveal';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'services' });
  return { title: t('title') };
}

const services = [
  {
    key: 'registration',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-8 h-8">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <path d="M12 18v-6M9 15h6" />
      </svg>
    ),
    color: 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-300',
    border: 'hover:border-blue-300 dark:hover:border-blue-700',
  },
  {
    key: 'business',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-8 h-8">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
      </svg>
    ),
    color: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-300',
    border: 'hover:border-emerald-300 dark:hover:border-emerald-700',
  },
  {
    key: 'parks',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-8 h-8">
        <path d="M12 22V12M12 12C12 8 8 5 3 5M12 12C12 8 16 5 21 5" />
        <path d="M8 22h8" />
      </svg>
    ),
    color: 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-300',
    border: 'hover:border-green-300 dark:hover:border-green-700',
  },
  {
    key: 'harbour',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-8 h-8">
        <path d="M2 20h20M6 20l2-6M18 20l-2-6M12 14V4M8 8h8" />
      </svg>
    ),
    color: 'bg-cyan-50 dark:bg-cyan-900/20 text-cyan-600 dark:text-cyan-300',
    border: 'hover:border-cyan-300 dark:hover:border-cyan-700',
  },
  {
    key: 'health',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-8 h-8">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
        <path d="M12 8v8M8 12h8" />
      </svg>
    ),
    color: 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-300',
    border: 'hover:border-red-300 dark:hover:border-red-700',
  },
  {
    key: 'mosque',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-8 h-8">
        <path d="M12 2C8 2 5 5 5 9c0 4 7 13 7 13s7-9 7-13c0-4-3-7-7-7z" />
        <circle cx="12" cy="9" r="3" />
      </svg>
    ),
    color: 'bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-300',
    border: 'hover:border-amber-300 dark:hover:border-amber-700',
  },
  {
    key: 'map',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-8 h-8">
        <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
        <line x1="9" y1="3" x2="9" y2="18" />
        <line x1="15" y1="6" x2="15" y2="21" />
      </svg>
    ),
    color: 'bg-sky-50 dark:bg-sky-900/20 text-sky-600 dark:text-sky-300',
    border: 'hover:border-sky-300 dark:hover:border-sky-700',
  },
  {
    key: 'boat',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-8 h-8">
        <path d="M3 17l2-8h14l2 8H3z" />
        <path d="M12 9V3M8 3h8" />
        <path d="M2 20h20" />
      </svg>
    ),
    color: 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-300',
    border: 'hover:border-indigo-300 dark:hover:border-indigo-700',
  },
] as const;

export default function ServicesPage() {
  const t = useTranslations('services');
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

      {/* Services grid */}
      <section className="py-24 bg-[--background]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map(({ key, icon, color, border }, i) => (
              <ScrollReveal key={key} delay={i * 0.05}>
                <div
                  className={`group p-6 rounded-2xl bg-[--card] border border-[--border] card-lift`}
                >
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-5 ${color} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                    {icon}
                  </div>
                  <h3 className="font-bold text-[--foreground] text-base mb-2 group-hover:text-[#0c4a6e] dark:group-hover:text-[#34d399] transition-colors">
                    {t(`items.${key}.title`)}
                  </h3>
                  <p className="text-sm text-[--muted] leading-relaxed">
                    {t(`items.${key}.desc`)}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
