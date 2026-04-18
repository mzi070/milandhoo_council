import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { Hero } from '@/components/Hero';
import { StatsBar } from '@/components/StatsBar';
import { QuickLinks } from '@/components/QuickLinks';
import { NewsSection } from '@/components/NewsSection';
import { EventsSection } from '@/components/EventsSection';
import { AnnouncementsSection } from '@/components/AnnouncementsSection';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'metadata' });
  return {
    title: t('title'),
    description: t('home_description'),
  };
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBar />
      <QuickLinks />
      <NewsSection />
      <EventsSection />
      <AnnouncementsSection />
    </>
  );
}

