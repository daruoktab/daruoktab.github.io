import logoUgm from '$lib/assets/images/logo-ugm.webp';

export type EducationItem = {
  institution: string;
  degree: string;
  location?: string;
  period: string;
  gpa?: string;
  logo?: string;
  highlights?: string[];
};

export const education: EducationItem[] = [
  {
    institution: 'Universitas Gadjah Mada',
    degree: 'Bachelor of Information Technology (S-1)',
    location: 'Yogyakarta, DIY',
    period: 'Aug 2021 - May 2026',
    gpa: 'GPA 3.16 / 4.00',
    logo: logoUgm,
    highlights: [
      'Admitted through the PBUB Sports Track (Chess) in 2021 based on national and international competitive achievements.',
      'Awardee of the Dato’ Low Tuck Kwong – Purnomo Yusgiantoro Center (PYC) Scholarship (Jun 2025).',
    ],
  },
];
