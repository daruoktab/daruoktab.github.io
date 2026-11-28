export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  issueDate?: string;
  description?: string;
  credentialUrl?: string;
  image?: string;
  /** Local path ('/certificates/x.pdf') or https URL; Drive share links are auto-converted */
  pdf?: string;
  skills: string[];
};

export const certificates: Certificate[] = [
  {
    id: 'datacamp-ai-engineer-for-developers-associate',
    title: 'AI Engineer for Developers Associate',
    issuer: 'DataCamp',
    issueDate: 'Aug 2025',
    description:
      'Assessed on designing, building, and integrating LLM-powered features into software applications using Python and external AI APIs (ID: AIEDA0014410892879).',
    credentialUrl: 'https://www.datacamp.com/certificate/AIEDA0014410892879',
    image: '/certificates/AIEDA0014410892879.webp',
    skills: ['Python', 'Large Language Models', 'AI APIs', 'AI Engineering'],
  },
  {
    id: 'ibm-ai-product-manager-professional-certificate',
    title: 'IBM AI Product Manager Professional Certificate',
    issuer: 'IBM & SkillUp (Coursera)',
    issueDate: 'Jul 2025',
    description:
      'Completed a 10-course program covering AI Product Management, Generative AI foundations, prompt engineering, and AI product lifecycle management (ID: GAR0H78E05DI).',
    credentialUrl:
      'https://www.coursera.org/account/accomplishments/professional-cert/GAR0H78E05DI',
    image: '/certificates/GAR0H78E05DI.webp',
    skills: ['AI Product Management', 'Generative AI', 'Prompt Engineering', 'Product Lifecycle'],
  },
  {
    id: 'dev-certification-ml-tensorflow-dcml',
    title: 'Dev Certification for ML with TensorFlow (DCML)',
    issuer: 'dev.id',
    issueDate: 'Apr 2025 – Apr 2028',
    description:
      'Passed a practical exam, project submission, and technical exit interview on building and training Machine Learning models with TensorFlow (ID: KRW23L2VND).',
    credentialUrl: 'https://dev.id/certificate/verify/KRW23L2VND',
    image: '/certificates/KRW23L2VND.webp',
    skills: ['Machine Learning', 'TensorFlow', 'Deep Learning', 'Python'],
  },
  {
    id: 'fide-candidate-master-cm',
    title: 'FIDE Candidate Master (CM)',
    issuer: 'FIDE - World Chess Federation',
    issueDate: 'Aug 2018',
    description:
      'Earned the lifetime direct CM title by finishing 2nd (Silver Medal) in Open U-16 Standard at the 3rd Eastern Asia Youth Chess Championship in Shanghai, China (FIDE ID: 7108036).',
    credentialUrl: 'https://ratings.fide.com/profile/7108036',
    skills: [
      'Competitive Chess',
      'Analytical Thinking',
      'Strategic Calculation',
      'Problem Solving',
    ],
  },
];

export function getCertificateById(id: string): Certificate | undefined {
  return certificates.find((cert) => cert.id === id);
}

// Google Drive blocks /view links in iframes; /preview is the embeddable variant.
export function toEmbedUrl(url: string): string {
  return url.replace(/^(https:\/\/drive\.google\.com\/file\/d\/[^/]+)\/view.*$/, '$1/preview');
}
