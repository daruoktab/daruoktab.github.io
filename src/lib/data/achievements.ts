export type Achievement = {
  id: string;
  title: string;
  event: string;
  year: string;
  url?: string;
  urlLabel?: string;
  liveUrl?: string;
  projectId?: string;
  projectName: string;
  summary: string;
  problem: string;
  solution: string;
  vision: string;
  role: string;
  teamName: string;
  teamSummary: string;
  // Add teammates here once their names and roles are confirmed.
  teamMembers: { name: string; role: string; url?: string; avatar?: string }[];
  contributions: string[];
  // Set src to an imported team photo or public image URL; null shows the 404 placeholder.
  gallery: { src: string | null; alt: string }[];
};

export const achievements: Achievement[] = [
  {
    id: 'meta-hackathon-top-50-finalist',
    title: 'Top 50 Finalist',
    event: 'Meta Hackathon (UrFinance)',
    year: '2025',
    projectId: 'project-urfinance',
    projectName: 'UrFinance',
    gallery: [{ src: null, alt: 'UrFinance Meta Hackathon preview' }],
    summary:
      'Built a personal finance tracking application using a Multimodal LLM to extract transaction details from receipt and invoice images via OCR and summarize user expenses into structured financial reports.',
    problem:
      'Manual expense tracking from physical and digital receipts is tedious and error-prone, preventing users from maintaining accurate personal finance records.',
    solution:
      'UrFinance uses a Multimodal LLM and OCR pipeline to automatically extract line items, merchant details, and totals from receipt and invoice images, transforming them into categorized financial reports.',
    vision:
      'Deliver frictionless, intelligent personal finance management powered by multimodal AI.',
    role: 'AI Engineer',
    teamName: 'UrFinance Team',
    teamSummary:
      'Developed for the Meta Hackathon (Oct 2025), where the project was selected as a Top 50 Finalist.',
    teamMembers: [
      {
        name: 'Daru Okta Buana',
        avatar: '/team/daru-okta-buana.webp',
        role: 'AI Engineer',
        url: 'https://www.linkedin.com/in/daru-okta-buana/',
      },
    ],
    contributions: [
      'Built a personal finance tracking application using a Multimodal LLM to extract transaction details from receipt and invoice images via OCR.',
      'Created a backend data pipeline to parse, categorize, and summarize user expenses into structured financial reports.',
    ],
  },
  {
    id: 'bangkit-distinction-graduate',
    title: 'Distinction Graduate (Top 10% of Cohort)',
    event: 'Bangkit Academy 2024 (Google, GoTo & Traveloka)',
    year: '2024',
    projectId: 'project-fixu-bangkit-capstone',
    projectName: 'FixU — Mental Health Screening App',
    gallery: [{ src: null, alt: 'FixU Bangkit Academy Capstone preview' }],
    summary:
      'Graduated with Distinction (Top 10% of cohort) from the Bangkit Academy Machine Learning path and built FixU, a mental health screening application combining Neural Networks and RAG with the Gemini API.',
    problem:
      'Accessible, preliminary mental health screening and empathetic informational support require both structured assessment models and reliable, context-aware conversational guidance.',
    solution:
      'Combined TensorFlow Neural Networks for screening assessment with a Retrieval-Augmented Generation (RAG) pipeline powered by the Google Gemini API, incorporating user feedback loops to refine response relevance.',
    vision:
      'Make empathetic, AI-assisted mental health screening and resources more accessible and trustworthy.',
    role: 'Machine Learning Cohort & Capstone ML Engineer',
    teamName: 'FixU Capstone Team',
    teamSummary:
      'Completed as the capstone project for Bangkit Academy 2024 (supported by Google, GoTo, and Traveloka), graduating with Distinction in the Top 10% of the cohort.',
    teamMembers: [
      {
        name: 'Daru Okta Buana',
        avatar: '/team/daru-okta-buana.webp',
        role: 'Machine Learning Engineer',
        url: 'https://github.com/daruoktab',
      },
    ],
    contributions: [
      'Graduated with Distinction (Top 10% of cohort) from an intensive Machine Learning program covering data preparation, deep learning, and model deployment with TensorFlow.',
      'Developed a mental health screening application combining Neural Networks and RAG with the Gemini API, incorporating user feedback to refine response relevance.',
    ],
  },
  {
    id: 'fide-candidate-master',
    title: 'FIDE Candidate Master (CM)',
    event: 'FIDE - World Chess Federation',
    url: 'https://ratings.fide.com/profile/7108036',
    urlLabel: 'FIDE Official Profile',
    year: '2018',
    projectName: 'FIDE Candidate Master (CM) — ID 7108036',
    gallery: [
      { src: '/team/daru-okta-buana.webp', alt: 'Daru Okta Buana — FIDE Candidate Master' },
    ],
    summary:
      'Awarded the lifetime international Candidate Master (CM) title by the World Chess Federation (FIDE) for achieving an official Elo rating above 2000 in international tournament play.',
    problem:
      'Competing at the international master level in chess requires deep analytical calculation, pattern recognition, strategic planning, and composure under pressure.',
    solution:
      'Achieved an official FIDE Elo rating above 2000 in international competitive play and later shared structured chess training as a FIDE CM instructor and university training manager.',
    vision:
      'Apply disciplined analytical thinking, structured calculation, and strategic problem-solving from master-level chess to complex AI engineering challenges.',
    role: 'FIDE Candidate Master (CM)',
    teamName: 'FIDE ID: 7108036',
    teamSummary:
      'Lifetime international title awarded by FIDE (World Chess Federation), complemented by leadership as Manager of Training at UKM Catur UGM and Chess Instructor at SCUA Pusat.',
    teamMembers: [
      {
        name: 'Daru Okta Buana',
        avatar: '/team/daru-okta-buana.webp',
        role: 'FIDE Candidate Master (CM)',
        url: 'https://ratings.fide.com/profile/7108036',
      },
    ],
    contributions: [
      'Earned the lifetime FIDE Candidate Master (CM) title by surpassing a 2000 official FIDE Elo rating in international tournaments.',
      'Taught structured chess classes covering opening preparation, tactical calculation, and endgame strategy at Sekolah Catur Utut Adianto (SCUA) Pusat.',
      'Coordinated training curriculum and tournament preparation as Manager of Training at UKM Catur UGM.',
    ],
  },
];
