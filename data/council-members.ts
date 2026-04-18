export interface CouncilMember {
  id: string;
  nameEn: string;
  nameDv: string;
  roleEn: string;
  roleDv: string;
  isPresident: boolean;
  ward?: string;
  wardDv?: string;
}

export const councilMembers: CouncilMember[] = [
  {
    id: '1',
    nameEn: 'Abdullah Athif',
    nameDv: 'ﻋﺒﺪﺍﷲ ﻋﺎﻃﻒ',
    roleEn: 'Council President',
    roleDv: 'ކައުންސިލް ﺭﺋﯿﺲ',
    isPresident: true,
  },
  {
    id: '2',
    nameEn: 'Ibrahim Rasheed',
    nameDv: 'ﺇﺑﺮﺍﻫﻴﻢ ﺭﺷﻴﺪ',
    roleEn: 'Councillor',
    roleDv: 'ﻛﻮﻧﺴﻠﺮ',
    isPresident: false,
    ward: 'North Ward',
    wardDv: 'ﺷ ﺩ',
  },
  {
    id: '3',
    nameEn: 'Aminath Shifa',
    nameDv: 'ﺁﻣﻨﺔ ﺷﻔﺎﺀ',
    roleEn: 'Councillor',
    roleDv: 'ﻛﻮﻧﺴﻠﺮ',
    isPresident: false,
    ward: 'South Ward',
    wardDv: 'ﺩ ﺩ',
  },
  {
    id: '4',
    nameEn: 'Mohamed Naseem',
    nameDv: 'ﻣﺤﻤﺪ ﻧﺴﻴﻢ',
    roleEn: 'Councillor',
    roleDv: 'ﻛﻮﻧﺴﻠﺮ',
    isPresident: false,
    ward: 'Central Ward',
    wardDv: 'ﻣ ﺩ',
  },
  {
    id: '5',
    nameEn: 'Fathimath Zeena',
    nameDv: 'ﻓﺎﻃﻤﺔ ﺯﻳﻨﺔ',
    roleEn: 'Councillor',
    roleDv: 'ﻛﻮﻧﺴﻠﺮ',
    isPresident: false,
    ward: 'Women\'s Seat',
    wardDv: 'ﺃﻧﻬﻨ ﺩ',
  },
];
