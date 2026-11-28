export type LanguageItem = {
  name: string;
  level: string;
  flag: string;
};

export type HighlightItem = {
  label: string;
  detail: string;
  icon: string;
};

export type AvailabilityInfo = {
  status: string;
  targetRoles: string;
  workModes: string;
};

export type AboutData = {
  headline: string;
  philosophy: string;
  availability: AvailabilityInfo;
  specializations: string[];
  highlights: HighlightItem[];
  languages: LanguageItem[];
  softSkills: string[];
  interests: string[];
};

export const aboutData: AboutData = {
  headline: 'AI Engineering Grounded in Grandmaster-Level Analytical Strategy',
  philosophy:
    'Holding the lifetime FIDE Candidate Master (CM) title in chess, I bring disciplined calculation, deep pattern recognition, and long-horizon strategic reasoning to AI engineering. Whether designing multimodal document extraction pipelines, fine-tuning large language models, or orchestrating agentic RAG systems with temporal knowledge graphs, I treat system architecture with the precision and foresight of master-level chess play.',
  availability: {
    status: 'AI Engineer Intern @ PT. Bali Towerindo',
    targetRoles: 'Open to Full-Time AI / LLM / ML Engineer',
    workModes: 'Jakarta / Bekasi · Hybrid · Remote',
  },
  specializations: [
    'Document AI (OCR & VLM)',
    'Agentic & Hybrid RAG',
    'Temporal Knowledge Graphs',
    'Model Merging & SFT',
    'vLLM & llama.cpp',
    'MCP & Tool Use',
    'LLM Evaluation',
    'FastAPI & Vector DB',
  ],
  highlights: [
    { label: 'AI Engineer Intern', detail: 'PT Bali Towerindo · Active', icon: 'lucide:briefcase' },
    { label: 'FIDE Candidate Master', detail: 'Lifetime Title · Elo 2000+', icon: 'lucide:crown' },
    {
      label: 'S-1 TI UGM (3.16)',
      detail: 'PYC Scholar · PBUB Chess',
      icon: 'lucide:graduation-cap',
    },
    { label: 'Distinction & Top 50', detail: 'Bangkit Top 10% · Meta', icon: 'lucide:trophy' },
  ],
  languages: [
    { name: 'Indonesian', level: 'Native', flag: '🇮🇩' },
    { name: 'Javanese', level: 'Fluent', flag: '🗣️' },
    { name: 'English', level: 'Intermediate', flag: '🇬🇧' },
  ],
  softSkills: [
    'Analytical Thinking',
    'Problem Solving',
    'Critical Thinking',
    'Attention to Detail',
    'Technical Communication',
    'Research & Documentation',
    'Team Collaboration',
    'Adaptability',
  ],
  interests: [
    'Competitive Chess',
    'Open-Weight AI Research',
    'Local GPU Optimization',
    'Strategy Game Mechanics',
  ],
};
