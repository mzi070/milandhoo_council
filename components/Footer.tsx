import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
    </svg>
  );
}
function TwitterIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}
function YoutubeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
      <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.95C5.12 20 12 20 12 20s6.88 0 8.59-.47a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58z" />
      <polygon fill="white" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
    </svg>
  );
}
function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export function Footer() {
  const t = useTranslations('footer');
  const nav = useTranslations('nav');
  const locale = useLocale();

  const quickLinks = [
    { href: `/${locale}`, label: nav('home') },
    { href: `/${locale}/council`, label: nav('council') },
    { href: `/${locale}/services`, label: nav('services') },
    { href: `/${locale}/events`, label: nav('events') },
    { href: `/${locale}/contact`, label: nav('contact') },
  ];

  const socials = [
    { href: 'https://facebook.com', label: 'Facebook', icon: <FacebookIcon /> },
    { href: 'https://twitter.com', label: 'Twitter / X', icon: <TwitterIcon /> },
    { href: 'https://youtube.com', label: 'YouTube', icon: <YoutubeIcon /> },
    { href: 'https://instagram.com', label: 'Instagram', icon: <InstagramIcon /> },
  ];

  return (
    <footer className="bg-[#070e1c] dark:bg-[#040b14] text-white mt-auto">
      {/* Decorative top border */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#059669]/40 to-transparent" />

      {/* Main footer */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Brand column */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              {/* Minimal logo mark */}
              <div className="w-10 h-10 rounded-xl bg-white/[0.08] border border-white/[0.1] flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
                  <path d="M2 18 Q6 14 12 18 Q18 22 22 18" stroke="#34d399" strokeWidth="2" strokeLinecap="round" fill="none" />
                  <line x1="12" y1="16" x2="12" y2="6" stroke="#34d399" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M12 6 Q8 3 5 4" stroke="#34d399" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                  <path d="M12 6 Q16 3 19 4" stroke="#34d399" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                </svg>
              </div>
              <div>
                <div className="font-bold text-sm leading-tight">
                  {locale === 'dv' ? 'ށ. މިލަންދޫ ކައުންސިލް' : 'Milandhoo Island Council'}
                </div>
                <div className="text-[11px] text-[#34d399]/70">
                  {locale === 'dv' ? 'ދިވެހިރާއްޖެ' : 'Republic of Maldives'}
                </div>
              </div>
            </div>
            <p className="text-sm text-white/40 leading-relaxed max-w-sm">{t('tagline')}</p>
            {/* Social links */}
            <div className="flex gap-2 pt-1">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-8 h-8 rounded-lg bg-white/[0.06] border border-white/[0.08] flex items-center justify-center text-white/40 hover:bg-[#059669] hover:text-white hover:border-[#059669] transition-all duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] font-bold text-white/30 uppercase tracking-[0.2em] mb-5">
              {t('quick_links')}
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/50 hover:text-[#34d399] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div className="md:col-span-4">
            <h3 className="text-[11px] font-bold text-white/30 uppercase tracking-[0.2em] mb-5">
              {t('contact_us')}
            </h3>
            <address className="not-italic space-y-3 text-sm text-white/50">
              <p>{t('address')}</p>
              <p>
                <a href={`tel:${t('phone')}`} className="hover:text-[#34d399] transition-colors">
                  {t('phone')}
                </a>
              </p>
              <p>
                <a href={`mailto:${t('email')}`} className="hover:text-[#34d399] transition-colors">
                  {t('email')}
                </a>
              </p>
              <div className="flex items-center gap-3 pt-2 text-[11px] text-white/25">
                <span>{t('coordinates')}</span>
                <span>·</span>
                <span>{t('atoll_code')}</span>
              </div>
            </address>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-[11px] text-white/30">{t('secretariat')}</p>
          <p className="text-[11px] text-white/20">{t('rights')}</p>
        </div>
      </div>
    </footer>
  );
}
