export interface University {
  id: string;
  name: string;
  shortName: string;
  state?: string;
  country: string;
  popularDomains: string[];
}

export const POPULAR_UNIVERSITIES: University[] = [
  {
    id: 'srm-ktr',
    name: 'SRM Institute of Science and Technology, Kattankulathur (Main Campus)',
    shortName: 'SRM IST Kattankulathur (KTR)',
    state: 'Tamil Nadu',
    country: 'India',
    popularDomains: ['srmist.edu.in', 'ktr.srmuniv.ac.in'],
  },
  {
    id: 'srm-ramapuram',
    name: 'SRM Institute of Science and Technology, Ramapuram Campus',
    shortName: 'SRM IST Ramapuram',
    state: 'Tamil Nadu',
    country: 'India',
    popularDomains: ['srmist.edu.in', 'rmp.srmist.edu.in'],
  },
  {
    id: 'srm-vadapalani',
    name: 'SRM Institute of Science and Technology, Vadapalani Campus',
    shortName: 'SRM IST Vadapalani',
    state: 'Tamil Nadu',
    country: 'India',
    popularDomains: ['srmist.edu.in', 'vdp.srmist.edu.in'],
  },
  {
    id: 'srm-trichy',
    name: 'SRM Institute of Science and Technology, Tiruchirappalli Campus',
    shortName: 'SRM IST Tiruchirappalli',
    state: 'Tamil Nadu',
    country: 'India',
    popularDomains: ['srmist.edu.in'],
  },
  {
    id: 'srm-delhi-ncr',
    name: 'SRM Institute of Science and Technology, Delhi-NCR Campus (Ghaziabad)',
    shortName: 'SRM IST Delhi-NCR',
    state: 'Uttar Pradesh',
    country: 'India',
    popularDomains: ['srmist.edu.in', 'ncr.srmuniv.ac.in'],
  },
  {
    id: 'srm-ap',
    name: 'SRM University AP, Amaravati',
    shortName: 'SRM University AP',
    state: 'Andhra Pradesh',
    country: 'India',
    popularDomains: ['srmap.edu.in'],
  },
  {
    id: 'srm-haryana',
    name: 'SRM University Delhi-NCR, Sonepat (Haryana)',
    shortName: 'SRM University Haryana',
    state: 'Haryana',
    country: 'India',
    popularDomains: ['srmuniversity.ac.in'],
  },
  {
    id: 'srm-sikkim',
    name: 'SRM University Sikkim, Gangtok',
    shortName: 'SRM University Sikkim',
    state: 'Sikkim',
    country: 'India',
    popularDomains: ['srmus.edu.in', 'srmist.edu.in'],
  },
];

export const OTHER_COLLEGE_OPTION = 'OTHER_COLLEGE';
