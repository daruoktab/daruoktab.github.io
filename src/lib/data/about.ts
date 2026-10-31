export type LanguageItem = {
  name: string;
  level: string;
  flag: string;
};

export type AboutData = {
  headline: string;
  philosophy: string;
  languages: LanguageItem[];
  softSkills: string[];
  interests: string[];
};

export const aboutData: AboutData = {
  headline: 'AI Engineering Grounded in Grandmaster-Level Analytical Strategy',
  philosophy:
    'Holding the lifetime FIDE Candidate Master (CM) title in chess, I bring disciplined calculation, deep pattern recognition, and long-horizon strategic reasoning to AI engineering. Whether designing multimodal document extraction pipelines, fine-tuning large language models, or orchestrating agentic RAG systems with temporal knowledge graphs, I treat system architecture with the precision and foresight of master-level chess play.',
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
    'Generative AI',
    'LLM Fine-Tuning',
    'Competitive Chess',
    'Open Source',
    'AI Safety & Evaluation',
    'Backend Architecture',
  ],
};
