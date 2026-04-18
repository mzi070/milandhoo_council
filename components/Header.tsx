'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations, useLocale } from 'next-intl';
import { useTheme } from '@/components/ThemeProvider';
import { motion, AnimatePresence } from 'framer-motion';
import Fuse from 'fuse.js';
import { newsItems } from '@/data/news';

// ─── SVG Icons ────────────────────────────────────────────────────────────────
function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]">
      <circle cx="12" cy="12" r="5" />
      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
    </svg>
  );
}
function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]">
      <path d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z" />
    </svg>
  );
}
function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]">
      <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}
function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className="w-5 h-5">
      <line x1="4" y1="7" x2="20" y2="7" /><line x1="4" y1="12" x2="20" y2="12" /><line x1="4" y1="17" x2="20" y2="17" />
    </svg>
  );
}
function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className="w-5 h-5">
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}
function LogoIcon() {
  return (
    <svg viewBox="0 0 36 36" fill="none" className="w-9 h-9" aria-hidden="true">
      {/* Ocean circle */}
      <circle cx="18" cy="18" r="16" fill="#0c4a6e" />
      <circle cx="18" cy="18" r="16" fill="url(#logo-grad)" />
      {/* Island shape */}
      <ellipse cx="18" cy="21" rx="8" ry="3" fill="#059669" opacity="0.9" />
      {/* Palm trunk */}
      <path d="M18 21V12" stroke="#f1f5f9" strokeWidth="1.5" strokeLinecap="round" />
      {/* Palm fronds */}
      <path d="M18 12C15 8 10 9 10 9" stroke="#34d399" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d="M18 12C21 8 26 9 26 9" stroke="#34d399" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d="M18 12C17 7 18 4 18 4" stroke="#34d399" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      {/* Wave */}
      <path d="M6 26Q12 23 18 26Q24 29 30 26" stroke="white" strokeWidth="1" strokeLinecap="round" fill="none" opacity="0.4" />
      <defs>
        <linearGradient id="logo-grad" x1="0" y1="0" x2="36" y2="36">
          <stop offset="0%" stopColor="#0c4a6e" />
          <stop offset="100%" stopColor="#082f49" />
        </linearGradient>
      </defs>
    </svg>
  );
}

// ─── Fuse search setup ────────────────────────────────────────────────────────
const searchData = newsItems.map((n) => ({
  title: n.titleEn,
  excerpt: n.excerptEn,
  slug: n.slug,
  type: 'News',
}));

const fuse = new Fuse(searchData, {
  keys: ['title', 'excerpt'],
  threshold: 0.4,
});

// ─── Header ───────────────────────────────────────────────────────────────────
export function Header() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => { setMounted(true); }, []);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  // Close menu on escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setMenuOpen(false); setSearchOpen(false); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const otherLocale = locale === 'en' ? 'dv' : 'en';
  const toggleLocalePath = pathname.replace(`/${locale}`, `/${otherLocale}`);

  const searchResults = searchQuery.length > 1 ? fuse.search(searchQuery).slice(0, 5) : [];

  const navLinks = [
    { href: `/${locale}`, label: t('home') },
    { href: `/${locale}/council`, label: t('council') },
    { href: `/${locale}/services`, label: t('services') },
    { href: `/${locale}/events`, label: t('events') },
    { href: `/${locale}/contact`, label: t('contact') },
  ];

  const isActive = (href: string) =>
    href === `/${locale}` ? pathname === `/${locale}` : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass shadow-[0_1px_3px_rgba(0,0,0,0.05),0_8px_24px_rgba(0,0,0,0.04)] border-b border-[--border]'
          : 'bg-white/95 dark:bg-transparent border-b border-[--border]/60 dark:border-transparent shadow-sm dark:shadow-none'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-[72px]">
          {/* Logo */}
          <Link
            href={`/${locale}`}
            className="flex items-center gap-3 group focus-ring"
            aria-label="Milandhoo Island Council — Home"
          >
            <div className="transition-transform duration-300 group-hover:scale-105">
              <LogoIcon />
            </div>
            <div className="hidden sm:block">
              <div
                className={`font-semibold text-[13px] leading-tight tracking-tight transition-colors duration-300 ${
                  scrolled ? 'text-[--foreground]' : 'text-[--foreground] dark:text-white'
                }`}
              >
                {locale === 'dv' ? 'ށ. މިލަންދޫ ކައުންސިލް' : 'Milandhoo Island Council'}
              </div>
              <div
                className={`text-[11px] font-medium transition-colors duration-300 ${
                  scrolled ? 'text-[--muted]' : 'text-[--muted] dark:text-white/60'
                }`}
              >
                {locale === 'dv' ? 'ދިވެހިރާއްޖެ' : 'Shaviyani Atoll'}
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-3.5 py-2 rounded-lg text-[13px] font-medium transition-all duration-200 focus-ring ${
                  isActive(link.href)
                    ? scrolled
                      ? 'text-[#0c4a6e] dark:text-[#38bdf8] bg-[#0c4a6e]/[0.06] dark:bg-[#38bdf8]/10'
                      : 'text-[#0c4a6e] dark:text-white bg-[#0c4a6e]/[0.06] dark:bg-white/15'
                    : scrolled
                    ? 'text-[--muted] hover:text-[--foreground] hover:bg-[--surface]'
                    : 'text-[--muted] dark:text-white/70 hover:text-[--foreground] dark:hover:text-white hover:bg-[--surface] dark:hover:bg-white/10'
                }`}
              >
                {link.label}
                {isActive(link.href) && (
                  <motion.div
                    layoutId="nav-indicator"
                    className={`absolute bottom-0 left-3 right-3 h-0.5 rounded-full ${
                      scrolled ? 'bg-[#0c4a6e] dark:bg-[#38bdf8]' : 'bg-[#0c4a6e] dark:bg-white'
                    }`}
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-1">
            {/* Search */}
            <button
              onClick={() => setSearchOpen((v) => !v)}
              aria-label={t('search')}
              className={`p-2 rounded-lg transition-all duration-200 focus-ring ${
                scrolled
                  ? 'text-[--muted] hover:text-[--foreground] hover:bg-[--surface]'
                  : 'text-[--muted] dark:text-white/70 hover:text-[--foreground] dark:hover:text-white hover:bg-[--surface] dark:hover:bg-white/10'
              }`}
            >
              <SearchIcon />
            </button>

            {/* Dark mode toggle */}
            {mounted && (
              <button
                onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
                aria-label={t('toggle_dark')}
                className={`p-2 rounded-lg transition-all duration-200 focus-ring ${
                  scrolled
                    ? 'text-[--muted] hover:text-[--foreground] hover:bg-[--surface]'
                    : 'text-[--muted] dark:text-white/70 hover:text-[--foreground] dark:hover:text-white hover:bg-[--surface] dark:hover:bg-white/10'
                }`}
              >
                {resolvedTheme === 'dark' ? <SunIcon /> : <MoonIcon />}
              </button>
            )}

            {/* Language toggle */}
            <Link
              href={toggleLocalePath}
              className={`hidden sm:inline-flex items-center px-3 py-1.5 rounded-lg text-[11px] font-semibold tracking-wide uppercase transition-all duration-200 focus-ring ${
                scrolled
                  ? 'text-[--muted] hover:text-[--foreground] bg-[--surface] hover:bg-[--surface-2]'
                  : 'text-[--muted] dark:text-white/70 hover:text-[--foreground] dark:hover:text-white bg-[--surface] dark:bg-white/10 hover:bg-[--surface-2] dark:hover:bg-white/15'
              }`}
            >
              {t('language')}
            </Link>

            {/* Mobile hamburger */}
            <button
              className={`lg:hidden p-2 rounded-lg transition-all duration-200 focus-ring ${
                scrolled
                  ? 'text-[--muted] hover:text-[--foreground] hover:bg-[--surface]'
                  : 'text-[--muted] dark:text-white/70 hover:text-[--foreground] dark:hover:text-white hover:bg-[--surface] dark:hover:bg-white/10'
              }`}
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? t('close_menu') : t('open_menu')}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {/* Expandable search bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="overflow-hidden pb-4"
            >
              <div className="relative">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[--muted] pointer-events-none">
                  <SearchIcon />
                </div>
                <input
                  ref={searchRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('search_placeholder')}
                  className={`w-full rounded-xl px-4 py-3 pl-11 text-sm outline-none transition-all duration-200 focus-ring ${
                    scrolled
                      ? 'bg-[--surface] text-[--foreground] placeholder:text-[--muted] border border-[--border] focus:border-[#0c4a6e] dark:focus:border-[#38bdf8]'
                      : 'bg-[--surface] dark:bg-white/10 border border-[--border] dark:border-white/20 text-[--foreground] dark:text-white placeholder:text-[--muted] dark:placeholder:text-white/50 focus:border-[#0c4a6e] dark:focus:border-white/40'
                  }`}
                />
                {searchResults.length > 0 && (
                  <ul className="absolute top-full mt-2 left-0 right-0 bg-[--card] rounded-xl shadow-2xl overflow-hidden z-50 border border-[--border]">
                    {searchResults.map(({ item }) => (
                      <li key={item.slug}>
                        <Link
                          href={`/${locale}/news/${item.slug}`}
                          onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
                          className="flex items-center gap-3 px-4 py-3 hover:bg-[--surface] transition-colors text-sm text-[--foreground]"
                        >
                          <span className="text-[10px] font-bold text-[#059669] dark:text-[#34d399] uppercase tracking-wider bg-[#059669]/10 dark:bg-[#34d399]/10 px-2 py-0.5 rounded-md shrink-0">
                            {item.type}
                          </span>
                          <span className="truncate">{item.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
                {searchQuery.length > 1 && searchResults.length === 0 && (
                  <p className="absolute top-full mt-2 left-0 right-0 bg-[--card] rounded-xl shadow-2xl px-4 py-3 text-sm text-[--muted] border border-[--border]">
                    {t('no_results')}
                  </p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setMenuOpen(false)}
            />
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 260 }}
              className="fixed inset-y-0 right-0 w-80 bg-[--card] dark:bg-[--surface] shadow-2xl z-50 flex flex-col lg:hidden border-l border-[--border]"
              aria-label="Mobile navigation"
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between px-6 h-16 border-b border-[--border]">
                <div className="flex items-center gap-2.5">
                  <LogoIcon />
                  <span className="font-semibold text-sm text-[--foreground]">
                    {locale === 'dv' ? 'މިލަންދޫ' : 'Milandhoo'}
                  </span>
                </div>
                <button
                  className="p-2 rounded-lg text-[--muted] hover:text-[--foreground] hover:bg-[--surface] transition-colors"
                  onClick={() => setMenuOpen(false)}
                  aria-label={t('close_menu')}
                >
                  <CloseIcon />
                </button>
              </div>

              {/* Nav links */}
              <div className="flex-1 overflow-y-auto py-4 px-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 mb-1 ${
                      isActive(link.href)
                        ? 'bg-[#0c4a6e]/[0.06] dark:bg-[#38bdf8]/10 text-[#0c4a6e] dark:text-[#38bdf8]'
                        : 'text-[--muted] hover:text-[--foreground] hover:bg-[--surface]'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              {/* Drawer footer */}
              <div className="border-t border-[--border] p-4">
                <Link
                  href={toggleLocalePath}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center px-4 py-2.5 rounded-xl text-sm font-medium bg-[--surface] text-[--foreground] hover:bg-[--surface-2] transition-colors"
                >
                  {t('language')}
                </Link>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
