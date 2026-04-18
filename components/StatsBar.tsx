'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useInView } from 'framer-motion';

interface StatItem {
  valueKey: string;
  labelKey: string;
  numericTarget: number;
  suffix: string;
  prefix?: string;
  icon: React.ReactNode;
}

const stats: StatItem[] = [
  {
    valueKey: 'population_value', labelKey: 'population', numericTarget: 2094, suffix: '',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" /></svg>,
  },
  {
    valueKey: 'area_value', labelKey: 'area', numericTarget: 126, suffix: ' ha',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" /><line x1="9" y1="3" x2="9" y2="18" /><line x1="15" y1="6" x2="15" y2="21" /></svg>,
  },
  {
    valueKey: 'distance_value', labelKey: 'distance', numericTarget: 235, suffix: ' km',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5"><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" /></svg>,
  },
  {
    valueKey: 'since_value', labelKey: 'since', numericTarget: 2005, suffix: '',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>,
  },
];

function AnimatedNumber({ target, suffix, prefix = '' }: { target: number; suffix: string; prefix?: string }) {
  const [current, setCurrent] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const start = performance.now();
    const frame = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4); // ease-out quartic
      setCurrent(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}{current.toLocaleString()}{suffix}
    </span>
  );
}

export function StatsBar() {
  const t = useTranslations('stats');

  return (
    <section className="relative -mt-1 z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 -mt-8">
          {stats.map((stat, i) => (
            <div
              key={stat.labelKey}
              className="group relative bg-[--card] rounded-2xl border border-[--border] p-6 text-center card-lift"
            >
              <div className="mx-auto mb-3 w-10 h-10 rounded-xl bg-[#0c4a6e]/[0.06] dark:bg-[#38bdf8]/10 flex items-center justify-center text-[#0c4a6e] dark:text-[#38bdf8]">
                {stat.icon}
              </div>
              <div className="text-2xl sm:text-3xl font-black text-[--foreground] mb-1">
                <AnimatedNumber
                  target={stat.numericTarget}
                  suffix={stat.suffix}
                  prefix={stat.prefix}
                />
              </div>
              <div className="text-[11px] text-[--muted] font-semibold uppercase tracking-widest">
                {t(stat.labelKey)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
