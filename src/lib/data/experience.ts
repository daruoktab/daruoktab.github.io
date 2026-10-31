import logoBaliTower from '$lib/assets/images/logo-balitower.webp';
import logoBangkit from '$lib/assets/images/logo-bangkit.webp';
import logoScua from '$lib/assets/images/logo-scua.webp';
import logoUgm from '$lib/assets/images/logo-ugm.webp';

export type ExperienceItem = {
  company: string;
  role: string;
  type: string;
  period: string;
  description: string[];
  tags: string[];
  logo?: string;
};

export const experiences: ExperienceItem[] = [
  {
    company: 'PT. Bali Towerindo Sentra, Tbk',
    role: 'AI Engineer Intern',
    type: 'Jakarta',
    logo: logoBaliTower,
    period: 'Aug 2026 - Oct 2026',
    description: [
      'Built an end-to-end Multimodal Document Extraction Pipeline combining layout-aware OCR and Vision-Language Models (VLMs) with automated quality checks to extract structured text, tables, and diagrams.',
      'Developed a Hybrid RAG & Text-to-SQL System using Vector Databases and reranking, supporting background document indexing and concurrent search queries.',
      'Managed on-premise LLM & VLM Inference Server Deployment using vLLM and llama.cpp, configuring quantized models and GPU resource allocation for production serving.',
      'Implemented FastAPI & Model Context Protocol (MCP) services with human-in-the-loop review workflows to expose verified document data to external chatbot applications.',
    ],
    tags: [
      'Multimodal LLM',
      'VLM',
      'OCR',
      'Hybrid RAG',
      'Text-to-SQL',
      'vLLM',
      'llama.cpp',
      'FastAPI',
      'MCP',
    ],
  },
  {
    company: 'Universitas Gadjah Mada',
    role: 'Undergraduate Researcher — Agentic RAG & Temporal Knowledge Graph',
    type: 'Yogyakarta',
    logo: logoUgm,
    period: 'Aug 2025 - Feb 2026',
    description: [
      'Developed an Agentic RAG System integrating Temporal Knowledge Graphs to manage long-term conversational memory in multi-turn chatbots.',
      'Evaluated retrieval accuracy and context retention on Indonesian-language queries to reduce factual hallucinations in LLM responses.',
    ],
    tags: ['Agentic RAG', 'Temporal Knowledge Graphs', 'LLMs', 'Hallucination Mitigation', 'NLP'],
  },
  {
    company: 'Sekolah Catur Utut Adianto (SCUA) Pusat',
    role: 'Chess Instructor & IT Staff',
    type: 'Remote',
    logo: logoScua,
    period: 'Oct 2024 - Dec 2024',
    description: [
      'Taught structured chess classes as a FIDE Candidate Master, covering opening preparation, tactical calculation, and endgame strategy.',
      'Supported the school’s daily IT operations, digital teaching materials, and online class infrastructure.',
    ],
    tags: ['FIDE Candidate Master', 'Chess Instruction', 'IT Operations', 'Digital Teaching'],
  },
  {
    company: 'Bangkit Academy (Google, GoTo & Traveloka)',
    role: 'Machine Learning Cohort (Distinction Graduate)',
    type: 'Remote',
    logo: logoBangkit,
    period: 'Sep 2024 - Dec 2024',
    description: [
      'Graduated with Distinction (Top 10% of cohort) from an intensive Machine Learning program covering data preparation, deep learning, and model deployment with TensorFlow.',
      'Capstone — FixU: Developed a mental health screening application combining Neural Networks and RAG with the Gemini API, incorporating user feedback to refine response relevance.',
    ],
    tags: ['Python', 'Machine Learning', 'Deep Learning', 'TensorFlow', 'RAG', 'Gemini API'],
  },
  {
    company: 'KKN-PPM UGM (Community Service)',
    role: 'AI Literacy Speaker & Facilitator',
    type: 'Sleman, Yogyakarta',
    logo: logoUgm,
    period: 'Jul 2024 - Aug 2024',
    description: [
      'Organized and delivered the workshop “Utilizing ChatGPT for Education” for elementary school teachers on using Generative AI in daily teaching activities.',
      'Introduced practical Prompt Engineering techniques (role prompting, output formatting, and context constraints) to assist teachers in drafting lesson plans, syllabi, and classroom materials.',
    ],
    tags: ['Generative AI', 'Prompt Engineering', 'AI Literacy', 'Education'],
  },
  {
    company: 'UKM Catur UGM',
    role: 'Manager of Training',
    type: 'Yogyakarta',
    logo: logoUgm,
    period: 'Jan 2023 - Dec 2023',
    description: [
      'Coordinated the training curriculum and weekly practice schedules for the university chess club.',
      'Prepared study materials and organized internal sparring and tournament preparation for club members.',
    ],
    tags: ['Training Management', 'Curriculum Design', 'Competitive Chess', 'Leadership'],
  },
];
