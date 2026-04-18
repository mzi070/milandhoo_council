export interface EventItem {
  id: string;
  date: string;
  endDate?: string;
  titleEn: string;
  titleDv: string;
  descriptionEn: string;
  descriptionDv: string;
  location: string;
  locationDv: string;
  slug: string;
}

export const events: EventItem[] = [
  {
    id: '1',
    date: '2026-05-15',
    endDate: '2026-05-17',
    titleEn: 'Milandhoo Annual Sports Festival 2026',
    titleDv: 'ށ. މިލަންދޫ ﺳﭙﻮﺭﺗﺲ ﻓﯿﺴﺘﯿﻮﻝ 2026',
    descriptionEn:
      'Annual inter-island sports festival featuring football, volleyball, badminton, and traditional Maldivian games. Open to all residents.',
    descriptionDv:
      'ފުޓްބޯލް، ވޮލީ، ﺑﯿﺪﻣﻨﺘﻦ، ދިވެހި ﮔﯿﻢ ހިމެނޭ ﻓﯿﺴﺘﯿﻮﻝ.',
    location: 'Milandhoo Sports Ground',
    locationDv: 'ށ. މިލަންދޫ ﺳﭙﻮﺭﺗﺲ ﮔﺮﻭﻧﺪ',
    slug: 'sports-festival-2026',
  },
  {
    id: '2',
    date: '2026-05-20',
    titleEn: 'Community Health Awareness Day',
    titleDv: 'ރައްޔިތު ﺳﯿﮫﮬﺖ ﮬﯿ ﺩﻭﻩ',
    descriptionEn:
      'Free health screenings, nutrition workshops, and wellness programs for all Milandhoo residents. Organised in partnership with the Milandhoo Health Centre.',
    descriptionDv:
      'ﮬﯿﻠﺎ ﺳﮑﺮﯾﻨﯿﻨﮓ، ﻧﯿﻮﺗﺮﯾﺸﻦ ﻭﺭﮐﺸﻮﭖ، ﻭﯾﻠﻨﯿﺲ ﭘﺮﻭﮔﺮﺍﻡ.',
    location: 'Milandhoo Health Centre',
    locationDv: 'ށ. މިލަންދޫ ﺳﯿﮫﮬﺖ ﻣﺮﮐﺰ',
    slug: 'health-awareness-day-2026',
  },
  {
    id: '3',
    date: '2026-07-26',
    titleEn: 'Independence Day Celebration — 61st Anniversary',
    titleDv: 'ދިވެހި ދަ ދ 61 ﻭﻧ ﺳ ﺕ',
    descriptionEn:
      "Celebrating the 61st anniversary of Maldivian Independence with traditional performances, island music, and community gatherings across Milandhoo.",
    descriptionDv:
      'ދ 61 ﻭﻧ ﺳ ﺩ ﻫﻔ ﻭ ﺩ ﭘ.',
    location: 'Milandhoo Island Main Square',
    locationDv: 'ށ. މިލަންދޫ ﻣﯿﺪﺍﻥ',
    slug: 'independence-day-2026',
  },
];
