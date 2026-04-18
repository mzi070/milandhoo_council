export interface NewsItem {
  id: string;
  date: string;
  category: string;
  categoryDv: string;
  titleEn: string;
  titleDv: string;
  excerptEn: string;
  excerptDv: string;
  slug: string;
}

export const newsItems: NewsItem[] = [
  {
    id: '1',
    date: '2026-04-10',
    category: 'Development',
    categoryDv: 'ތަރައްގީ',
    titleEn: 'Milandhoo Island Council Releases Strategic Development Plan 2026–2028',
    titleDv: 'ށ. މިލަންދޫ ކައުންސިލްގެ ތަރައްގީ ﭘﻼﻥ 2026–2028 ނެރެފި',
    excerptEn:
      'The Milandhoo Island Council has officially released its Strategic Development Plan covering 2026–2028, outlining key infrastructure, agriculture, and community initiatives.',
    excerptDv:
      'ށ. މިލަންދޫ ކައުންސިލުން 2026 ން 2028 ށް ކަވަރ ކުރާ ތަރައްގީ ﭘﻼﻥ ރަސްމީ ގޮތުން ނެރެފިއެވެ.',
    slug: 'strategic-plan-2026-2028',
  },
  {
    id: '2',
    date: '2026-03-22',
    category: 'Infrastructure',
    categoryDv: 'ތަމްސީލް',
    titleEn: 'New Desalination Plant Approved for Milandhoo Island',
    titleDv: 'ށ. މިލަންދޫ އަށް ފެން ތަނދިކުރާ ﻧﻈﺎﻡ ހެދުން ފާސްކޮށްފި',
    excerptEn:
      'The Ministry of Environment has approved installation of a new seawater desalination plant to address freshwater needs of Milandhoo\'s 2,094 residents.',
    excerptDv:
      'ތިމާ ވެށީ ވުޒާރާ ށ. މިލަންދޫ ގެ ފެން ތަނދިކުރާ ﻧﻈﺎﻡ ހެދުން ފާސްކޮށްފިއެވެ.',
    slug: 'desalination-plant-approved',
  },
  {
    id: '3',
    date: '2026-02-15',
    category: 'Agriculture',
    categoryDv: 'ދަނޑުވެރިކަން',
    titleEn: 'Annual Plantain Farming Season Begins with Record Yield Expected',
    titleDv: 'ދޮންކެޔޮ ހެދުމުގެ ﺳﯿﺰﻥ ފަށައިފި — ﺭﯾﮑﻮﺭﺩ ހާސިލް ލިބޭ ކަމުގެ ﮬﯿ',
    excerptEn:
      "Milandhoo's commercial plantain farmers have begun the 2026 planting season, with experts projecting a record yield to be distributed across Shaviyani Atoll and Malé.",
    excerptDv:
      'ށ. މިލަންދޫ ދޮންކެޔޮ ދަނޑުވެރިން 2026 ﺳﯿﺰﻥ ފަށައިފިއެވެ.',
    slug: 'plantain-farming-season-2026',
  },
];
