import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { councilMembers } from '@/data/council-members';
import { ScrollReveal } from '@/components/ScrollReveal';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'council' });
  return { title: t('title') };
}

const councilSections = [
  { key: 'committees', icon: '🏛️' },
  { key: 'meetings',   icon: '📋' },
  { key: 'women',      icon: '👩‍💼' },
  { key: 'involvement',icon: '🤝' },
  { key: 'secretariat',icon: '🏢' },
  { key: 'plans',      icon: '📊' },
  { key: 'projects',   icon: '🔧' },
  { key: 'reports',    icon: '📁' },
  { key: 'regulations',icon: '📜' },
  { key: 'rti',        icon: '🔍' },
] as const;

function MemberCard({
  member,
  locale,
  isPresident,
}: {
  member: (typeof councilMembers)[number];
  locale: string;
  isPresident?: boolean;
}) {
  const name = locale === 'dv' ? member.nameDv : member.nameEn;
  const role = locale === 'dv' ? member.roleDv : member.roleEn;
  const ward = locale === 'dv' ? member.wardDv : member.ward;

  return (
    <div
      className={`relative rounded-2xl border p-6 text-center card-lift ${
        isPresident
          ? 'border-[#0c4a6e]/30 bg-gradient-to-b from-[#0c4a6e]/[0.04] to-transparent dark:from-[#0c4a6e]/20 shadow-lg'
          : 'border-[--border] bg-[--card] hover:border-[#0c4a6e]/30'
      }`}
    >
      {isPresident && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gradient-to-r from-[#0c4a6e] to-[#0369a1] text-white shadow-md">
          ★ President
        </span>
      )}
      {/* Avatar */}
      <div
        className={`mx-auto mb-4 w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-black text-white shadow-lg ${
          isPresident ? 'bg-gradient-to-br from-[#0c4a6e] to-[#0369a1]' : 'bg-gradient-to-br from-[#059669] to-[#047857]'
        }`}
      >
        {member.nameEn.charAt(0)}
      </div>
      <h3 className="font-bold text-[--foreground] text-base">{name}</h3>
      <p className={`text-sm mt-1 font-medium ${isPresident ? 'text-[#0c4a6e] dark:text-[#34d399]' : 'text-[--muted]'}`}>
        {role}
      </p>
      {ward && <p className="text-xs text-[--muted] mt-0.5">{ward}</p>}
    </div>
  );
}

export default function CouncilPage() {
  const t = useTranslations('council');
  const tNav = useTranslations('nav');
  const locale = useLocale();
  const president = councilMembers.find((m) => m.isPresident);
  const councillors = councilMembers.filter((m) => !m.isPresident);

  return (
    <>
      {/* Page hero */}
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

      {/* Council members */}
      <section className="py-24 bg-[--background]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-2xl font-bold text-[--foreground] mb-10">{t('members_title')}</h2>
          </ScrollReveal>

          {/* President highlighted */}
          {president && (
            <ScrollReveal delay={0.05}>
              <div className="max-w-xs mx-auto mb-8">
                <MemberCard member={president} locale={locale} isPresident />
              </div>
            </ScrollReveal>
          )}

          {/* Other councillors */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {councillors.map((m, i) => (
              <ScrollReveal key={m.id} delay={i * 0.07}>
                <MemberCard member={m} locale={locale} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Sub-section grid */}
      <section className="py-24 bg-[--surface]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-2xl font-black text-[--foreground] mb-12">
              {locale === 'dv' ? 'ކައުންސިލްގެ ބައިތައް' : 'Council Sections'}
            </h2>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {councilSections.map(({ key, icon }, i) => (
              <ScrollReveal key={key} delay={i * 0.05}>
                <div className="group p-5 rounded-2xl bg-[--card] border border-[--border] card-lift">
                  <div className="text-2xl mb-3">{icon}</div>
                  <h3 className="font-bold text-sm text-[--foreground] group-hover:text-[#0c4a6e] dark:group-hover:text-[#34d399] transition-colors">
                    {t(`sections.${key}.title`)}
                  </h3>
                  <p className="text-xs text-[--muted] mt-1 leading-relaxed line-clamp-3">
                    {t(`sections.${key}.desc`)}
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
