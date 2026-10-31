import projectFallback from '$lib/assets/images/404.webp';

export type Project = {
  id: string;
  number: string;
  title: string;
  description: string;
  role: string;
  year: string;
  type: string;
  technologies: string[];
  href: string;
  image: string;
  details: string;
  category: string;
  gallery: string[];
  ownership: string;
  team: string;
  demoUrl: string | null;
  repositoryUrl: string | null;
  responsibilities: string[];
  features: string[];
  impacts: string[];
};

type ProjectContent = {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  demoUrl?: string;
  category: string;
  year?: string;
  role?: string;
  ownership?: string;
  team?: string;
  responsibilities?: string[];
  features?: string[];
  impacts?: string[];
};

const projectContent: ProjectContent[] = [
  {
    id: 'project-multimodal-document-extraction-hybrid-rag',
    title: 'Multimodal Document Extraction & Hybrid RAG System',
    description:
      'End-to-end multimodal document extraction pipeline combining layout-aware OCR and Vision-Language Models (VLMs) with automated quality checks, paired with a Hybrid RAG & Text-to-SQL engine and on-premise vLLM/llama.cpp inference exposed via FastAPI and Model Context Protocol (MCP).',
    technologies: [
      'Python',
      'FastAPI',
      'VLMs',
      'OCR',
      'Hybrid RAG',
      'Text-to-SQL',
      'vLLM',
      'llama.cpp',
      'MCP',
    ],
    githubUrl: 'https://github.com/daruoktab',
    category: 'AI/ML',
    year: '2026',
    role: 'AI Engineer Intern',
    ownership: 'Enterprise AI Project',
    team: 'PT. Bali Towerindo Sentra, Tbk',
    responsibilities: [
      'Built an end-to-end Multimodal Document Extraction Pipeline combining layout-aware OCR and Vision-Language Models (VLMs) with automated quality checks to extract structured text, tables, and diagrams.',
      'Developed a Hybrid RAG & Text-to-SQL System using Vector Databases and reranking, supporting background document indexing and concurrent search queries.',
      'Managed on-premise LLM & VLM Inference Server Deployment using vLLM and llama.cpp, configuring quantized models and GPU resource allocation for production serving.',
      'Implemented FastAPI & Model Context Protocol (MCP) services with human-in-the-loop review workflows to expose verified document data to external chatbot applications.',
    ],
    features: [
      'Layout-aware OCR and VLM extraction for structured text, tables, and diagrams',
      'Hybrid RAG and Text-to-SQL retrieval with vector search and reranking',
      'On-premise quantized LLM & VLM serving with vLLM and llama.cpp',
      'FastAPI & Model Context Protocol (MCP) integration with Human-in-the-Loop review',
    ],
    impacts: [
      'Automated extraction and verification of complex enterprise documents for downstream AI assistants.',
      'Enabled reliable low-latency on-premise LLM/VLM serving and hybrid retrieval.',
    ],
  },
  {
    id: 'project-indonesian-sft-t5gemma-2',
    title: 'Indonesian SFT T5Gemma-2 Fine-Tuning',
    description:
      'Supervised Fine-Tuning (SFT) of the T5Gemma-2 model using parameter-efficient fine-tuning (LoRA / PEFT) and custom training callbacks to improve Indonesian conversational and question-answering performance, published on Hugging Face.',
    technologies: ['Python', 'T5Gemma-2', 'SFT', 'LoRA / PEFT', 'Hugging Face', 'PyTorch'],
    githubUrl: 'https://github.com/daruoktab',
    demoUrl: 'https://huggingface.co/',
    category: 'AI/ML',
    year: '2026',
    role: 'AI Developer',
    ownership: 'Independent Project',
    team: 'Independent Project',
    responsibilities: [
      'Fine-tuned the T5Gemma-2 model using Supervised Fine-Tuning (SFT) to improve Indonesian conversational and question-answering performance.',
      'Applied parameter-efficient fine-tuning (LoRA / PEFT) and custom training callbacks to adapt the model on limited compute resources.',
      'Published the fine-tuned model weights and usage documentation on Hugging Face.',
    ],
    features: [
      'Indonesian conversational and question-answering capabilities',
      'Parameter-efficient fine-tuning with LoRA / PEFT',
      'Custom training callbacks for resource-constrained compute',
      'Public model weights and documentation on Hugging Face',
    ],
    impacts: [
      'Improved Indonesian-language instruction following and QA accuracy on compact model weights.',
      'Provided open-access weights and reproducible usage documentation for the community.',
    ],
  },
  {
    id: 'project-agentic-rag-temporal-kg',
    title: 'Agentic RAG & Temporal Knowledge Graph',
    description:
      'Undergraduate research system integrating Agentic Retrieval-Augmented Generation (RAG) with Temporal Knowledge Graphs to manage long-term conversational memory in multi-turn Indonesian chatbots and mitigate factual hallucinations.',
    technologies: [
      'Python',
      'Agentic RAG',
      'Temporal Knowledge Graphs',
      'LLMs',
      'NLP',
      'LLM Evaluation',
    ],
    githubUrl: 'https://github.com/daruoktab',
    category: 'AI/ML',
    year: '2025 - 2026',
    role: 'Undergraduate Researcher',
    ownership: 'Academic Research',
    team: 'Universitas Gadjah Mada',
    responsibilities: [
      'Developed an Agentic RAG System integrating Temporal Knowledge Graphs to manage long-term conversational memory in multi-turn chatbots.',
      'Evaluated retrieval accuracy and context retention on Indonesian-language queries to reduce factual hallucinations in LLM responses.',
    ],
    features: [
      'Agentic retrieval orchestration for multi-turn conversations',
      'Temporal Knowledge Graph memory representation',
      'Context retention and temporal reasoning over Indonesian queries',
      'Hallucination evaluation and mitigation pipeline',
    ],
    impacts: [
      'Enhanced long-term conversational consistency and reduced factual hallucinations in Indonesian multi-turn dialogues.',
    ],
  },
  {
    id: 'project-urfinance',
    title: 'UrFinance — Multimodal Personal Finance Tracker',
    description:
      'Meta Hackathon Top 50 Finalist project: a personal finance tracking application using a Multimodal LLM to extract transaction details from receipt and invoice images via OCR, backed by an automated categorization and financial reporting pipeline.',
    technologies: ['Python', 'Multimodal LLM', 'OCR', 'FastAPI', 'Data Pipeline', 'REST API'],
    githubUrl: 'https://github.com/daruoktab',
    category: 'AI/ML',
    year: '2025',
    role: 'AI Engineer',
    ownership: 'Hackathon Project',
    team: 'UrFinance Team (Meta Hackathon)',
    responsibilities: [
      'Built a personal finance tracking application using a Multimodal LLM to extract transaction details from receipt and invoice images via OCR.',
      'Created a backend data pipeline to parse, categorize, and summarize user expenses into structured financial reports.',
    ],
    features: [
      'Receipt and invoice OCR via Multimodal LLM',
      'Automated transaction parsing and expense categorization',
      'Structured financial summary and reporting pipeline',
    ],
    impacts: [
      'Selected as a Top 50 Finalist at the Meta Hackathon (Oct 2025).',
      'Eliminated manual expense entry by converting raw receipt photos into structured financial insights.',
    ],
  },
  {
    id: 'project-fixu-bangkit-capstone',
    title: 'FixU — Mental Health Screening Application',
    description:
      'Bangkit Academy 2024 Distinction Capstone project: a mental health screening application combining Neural Networks and Retrieval-Augmented Generation (RAG) with the Google Gemini API, incorporating user feedback loops to refine response relevance.',
    technologies: [
      'Python',
      'TensorFlow',
      'Neural Networks',
      'RAG',
      'Google Gemini API',
      'Machine Learning',
    ],
    githubUrl: 'https://github.com/daruoktab',
    category: 'AI/ML',
    year: '2024',
    role: 'Machine Learning Engineer',
    ownership: 'Bangkit Academy Capstone',
    team: 'FixU Capstone Team',
    responsibilities: [
      'Developed and trained Neural Network models with TensorFlow for mental health screening.',
      'Integrated Retrieval-Augmented Generation (RAG) with the Google Gemini API for grounded, empathetic responses.',
      'Incorporated user feedback mechanisms to iteratively refine retrieval and response relevance.',
    ],
    features: [
      'Neural network-based mental health screening',
      'RAG pipeline powered by Google Gemini API',
      'User feedback loop for response refinement',
    ],
    impacts: [
      'Contributed to graduating with Distinction (Top 10% of cohort) from Bangkit Academy 2024.',
    ],
  },
];

export const projects: Project[] = projectContent.map((project, index) => ({
  id: project.id,
  number: String(index + 1).padStart(2, '0'),
  title: project.title,
  description: project.description,
  role: project.role ?? `${project.category} Developer`,
  year: project.year ?? '',
  type: project.category,
  technologies: project.technologies,
  href: project.demoUrl ?? project.githubUrl ?? '#',
  image: projectFallback,
  details: project.description,
  category: project.category,
  gallery: [projectFallback],
  ownership: project.ownership ?? 'Personal Project',
  team: project.team ?? 'Independent Project',
  demoUrl: project.demoUrl ?? null,
  repositoryUrl: project.githubUrl ?? null,
  responsibilities: project.responsibilities ?? [
    `Designed and developed the ${project.title} project.`,
    `Applied ${project.technologies.slice(0, 3).join(', ')} in the implementation.`,
  ],
  features: project.features ?? [
    project.description,
    `Built with ${project.technologies.join(', ')}.`,
  ],
  impacts: project.impacts ?? [
    `Demonstrates practical experience in ${project.category.toLowerCase()}.`,
  ],
}));
