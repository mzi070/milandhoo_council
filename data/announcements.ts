export type AnnouncementType = 'bid' | 'job' | 'general';

export interface Announcement {
  id: string;
  dateOpen: string;
  dateClosed: string;
  type: AnnouncementType;
  titleEn: string;
  titleDv: string;
  status: 'open' | 'closed';
  slug: string;
}

export const announcements: Announcement[] = [
  {
    id: '1',
    dateOpen: '2026-04-01',
    dateClosed: '2026-05-10',
    type: 'job',
    titleEn: 'Call for Applications: Council Administrative Officer',
    titleDv: 'ވަޒީފާ: ކައުންސިލް ﺃﺩﻣﻦ ﺃﻓﺴ',
    status: 'open',
    slug: 'job-administrative-officer',
  },
  {
    id: '2',
    dateOpen: '2026-04-05',
    dateClosed: '2026-05-05',
    type: 'bid',
    titleEn: 'Tender: Construction of Island Road Extension (Phase 2)',
    titleDv: 'ﺑﯿﺪ: ﺭ ﻭ ﺭ ﻡ (ﻓﯿﺰ 2)',
    status: 'open',
    slug: 'tender-road-extension-phase2',
  },
  {
    id: '3',
    dateOpen: '2026-04-15',
    dateClosed: '2026-04-25',
    type: 'general',
    titleEn: 'Public Consultation: Milandhoo Island Development Plan 2026',
    titleDv: 'ﻋﺎﻣ ﻣﺸﻮﺭ: ށ. މިލަންދޫ ﺕ ﭖ 2026',
    status: 'open',
    slug: 'public-consultation-development-plan-2026',
  },
];
