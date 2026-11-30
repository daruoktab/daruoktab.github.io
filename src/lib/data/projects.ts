import projectFallback from '$lib/assets/images/404.webp';

export type ProjectGalleryItem = {
  src: string;
  label: string;
  caption: string;
};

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
  imageFit?: 'cover' | 'contain';
  details: string;
  category: string;
  gallery: string[];
  galleryItems?: ProjectGalleryItem[];
  ownership: string;
  team: string;
  demoUrl: string | null;
  demoLabel?: string;
  repositoryUrl: string | null;
  repoLabel?: string;
  showcase?: 'prism-t5gemma2' | 'enterprise-doc-rag' | 'tempograph';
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
  demoLabel?: string;
  repoLabel?: string;
  image?: string;
  imageFit?: 'cover' | 'contain';
  gallery?: string[];
  galleryItems?: ProjectGalleryItem[];
  showcase?: 'prism-t5gemma2' | 'enterprise-doc-rag' | 'tempograph';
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
    id: 'project-prism-t5gemma2-4b',
    title: 'Prism-T5Gemma2-4B — Unified Multimodal Reranker & Decision Engine',
    description:
      'Open-weight non-autoregressive multimodal encoder-decoder unifying Lychee/KaLM-Reranker-V1-Large-R2, Bongard-Mini System-One bilinear judgment, and INTRA Reverse-QWK algebraic memory compression (870.4× cross-KV reduction) onto one T5Gemma-2 4B-4B backbone, available in both BF16 (15.05 GB) and 4-Bit NF4 (4.89 GB for 6 GB GPUs).',
    technologies: [
      'T5Gemma-2',
      'PyTorch',
      'Transformers',
      'SigLIP 417M',
      'BitsAndBytes NF4',
      'Task Arithmetic',
      'INTRA RQWK',
      'Hydragen LSE',
      'llama.cpp',
      'Hugging Face',
    ],
    demoUrl: 'https://huggingface.co/daruokta/prism-t5gemma2-4b',
    demoLabel: 'Hugging Face Model Card',
    githubUrl: 'https://github.com/daruoktab',
    repoLabel: 'GitHub Profile',
    image: '/images/prism/prism_architecture_animated.gif',
    imageFit: 'contain',
    showcase: 'prism-t5gemma2',
    galleryItems: [
      {
        src: '/images/prism/prism_architecture_animated.gif',
        label: 'Micro-Architecture',
        caption:
          'Complete 34L Encoder-Decoder Transformer micro-architecture & animated single-pass multimodal token journey (Input → MEP/INTRA → Merged Softmax → Dual Heads).',
      },
      {
        src: '/images/prism/token_window_flow_animated.gif',
        label: 'Context Window',
        caption:
          'Independent RoPE position spaces (0..N_enc-1 vs reset 0..N_dec-1), RoPE-free K_cross, and SWA vs. Global merged attention widths.',
      },
      {
        src: '/images/prism/funnel_vs_judge_animated.gif',
        label: 'Funnel vs. Judge',
        caption:
          'Zero re-encoding 2-hop synergy: Pointwise KaLM/Lychee Search Funnel narrows cached chunks into Listwise Bongard Bilinear Judge.',
      },
      {
        src: '/images/prism/compression_and_orthogonality.png',
        label: 'Orthogonality & 870×',
        caption:
          'Parameter-space separation across all 1,327 tensors (attn cos 0.0013/0.0007, 0% MLP overlap) and 870.4× cross-memory compression.',
      },
    ],
    category: 'AI/ML',
    year: '2026',
    role: 'AI Systems Researcher & Creator',
    ownership: 'Open-Source Model Release',
    team: 'Independent Research (daruokta)',
    responsibilities: [
      'Audited parameter-space orthogonality across all 1,327 tensors of google/t5gemma-2-4b-4b, proving near-zero interference (cos = 0.0013 / 0.0007 in attention, 0% overlap across 344 Bongard-only encoder/multimodal tensors) and designing the FP32 Split Task Arithmetic merge recipe (K1 + B_only1.0 + B_dec0.5).',
      'Implemented the unified PrismT5Gemma2 runtime combining exact token-count hierarchical Lychee MEP caching (r=2 base deriving r=4..32 algebraically), RoPE-aware INTRA Reverse-QWK INT8 k_bar compression (870.4× k_bar reduction), 2-row LM-head slicing, JEPA mean-centering, and Hydragen partitioned LSE batching.',
      'Built and verified the pre-quantized 4-Bit BitsAndBytes NF4 variant (4.90 GB load / 5.02 GB peak VRAM, 6/6 choice & 100% rerank accuracy) running locally on a 6 GB RTX 3060 Laptop GPU alongside custom llama.cpp T5Gemma-2 GGUF & decision-head validation.',
      'Authored reproducible evaluation suites (BF16 & NF4) covering multi-hop RAG, zero-shot multimodal SigLIP image reranking, calibrated noul/choice/score verdicts, and Indonesian TyDiQA, published openly on Hugging Face.',
    ],
    features: [
      'Single offline encoder pass shared across both Pointwise KaLM/Lychee Reranking and Listwise Bongard System-One Judgment (0 online re-encoding)',
      'Up to 870.4× cross-memory compression (142.61 MB → 0.16 MB / 1K tokens) via RoPE-free INTRA Reverse-QWK INT8 k_bar + hierarchical MEP pooling',
      'Native multimodal image + text support via intact 417M SigLIP vision tower and Bongard multimodal projector (256 → 64 pooled visual tokens)',
      'Dual weight variants on Hugging Face: full BF16 (15.05 GB) and calibration-free 4-Bit NF4 (4.89 GB) fitting consumer 6 GB CUDA GPUs',
    ],
    impacts: [
      'Achieved 100% pairwise reranking accuracy across r = 2..16, 3/3 zero-lexical-overlap 2-hop multi-hop pipeline accuracy (~300 ms), and 15/15 (100%) on Indonesian TyDiQA locally on a 6 GB laptop GPU.',
      'Unlocked emergent cross-paper stacking (1 + 1 > 2): zero-shot image reranking in KaLM via Bongard projector, MEP compression resilience in Bongard, and encoder de-anisotropy (0.833 → 0.459).',
      'Replaced 2–3 separate specialist reranker and verifier models with a single unified multimodal checkpoint delivering calibrated True/False/Null abstention and ordinal rubric scores.',
    ],
  },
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
    repoLabel: 'GitHub Profile (Private Enterprise Repo)',
    demoUrl: '#interactive-demo',
    demoLabel: 'Live Demo (Sanitized)',
    image: '/images/doc-intelligence/pipeline_architecture_animated.gif',
    imageFit: 'contain',
    showcase: 'enterprise-doc-rag',
    galleryItems: [
      {
        src: '/images/doc-intelligence/pipeline_architecture_animated.gif',
        label: 'System Architecture',
        caption:
          'Sanitized end-to-end conceptual pipeline: Multi-format ingestion → Layout OCR & VLM visual audit → Dual Hybrid RAG + Verified SQL store → Decoupled FastAPI/MCP gateway & HITL review.',
      },
      {
        src: '/images/doc-intelligence/dual_retrieval_flow_animated.gif',
        label: 'Hybrid RAG & SQL',
        caption:
          'Dual-track evidence routing via read-only MCP tools: narrative & visual context handled by Hybrid Vector/FTS + reranking, while tabular math routes to double-verified SQLite.',
      },
      {
        src: '/images/doc-intelligence/quality_hitl_governance_animated.gif',
        label: 'Quality & Governance',
        caption:
          'Defense-in-depth enterprise reliability: adaptive visual guardrails, tabular arithmetic reconciliation, atomic index versioning, and side-by-side Human-in-the-Loop review.',
      },
    ],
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
    title: 'Tempograph — Agentic RAG & Bi-Temporal Fact Graph',
    description:
      'SurrealDB-backed Agentic & Hybrid RAG system uniting a bi-temporal fact graph (episode → extracted_fact → entity ← community) with 768-d MTREE vector search, Graphiti-inspired dynamic entity deduplication, cosine ≥ 0.35 contradiction invalidation, Louvain communities, and RRF/MMR ranking for Indonesian long-context chatbots.',
    technologies: [
      'Python',
      'SurrealDB',
      'SurrealQL',
      'Agentic RAG',
      'Bi-Temporal Graph',
      'Google Gemini API',
      'rapidfuzz',
      'NetworkX Louvain',
      'RRF & MMR',
      'Novita AI',
    ],
    demoUrl: 'https://daruoktab.github.io/tempograph/',
    demoLabel: 'Live Demo & Showcase',
    githubUrl: 'https://github.com/daruoktab/tempograph',
    repoLabel: 'View Repository',
    image: '/images/tempograph/tempograph_architecture_animated.gif',
    imageFit: 'contain',
    showcase: 'tempograph',
    galleryItems: [
      {
        src: '/images/tempograph/tempograph_architecture_animated.gif',
        label: 'System Architecture',
        caption:
          'End-to-end Tempograph pipeline: 100-session Indonesian corpus → Graphiti-inspired fact ingestion → SurrealDB multi-model graph + 768-d MTREE store → Agentic & Hybrid retrieval.',
      },
      {
        src: '/images/tempograph/bitemporal_maintenance_animated.gif',
        label: 'Bi-Temporal Maintenance',
        caption:
          'Three memory hygiene passes: rapidfuzz + LLM dynamic entity deduplication, cosine ≥ 0.35 contradiction gate setting invalid_at without deleting history, and NetworkX Louvain community summaries.',
      },
      {
        src: '/images/tempograph/hybrid_retrieval_flow_animated.gif',
        label: 'Hybrid Retrieval & RRF',
        caption:
          'Parallel asyncio.gather retrieval fusing Agentic bi-temporal fact graph traversal (RRF + MMR + iterative sufficiency check) with top-5 Vanilla dense session passages.',
      },
    ],
    category: 'AI/ML',
    year: '2025 - 2026',
    role: 'Undergraduate Researcher & Creator',
    ownership: 'Open-Source Academic Research',
    team: 'Universitas Gadjah Mada',
    responsibilities: [
      'Architected a multi-model SurrealDB schema combining 768-dim MTREE cosine vector indices (extracted_fact, session_passage) with directed graph relations (has_fact, fact_involves, has_member) and bi-temporal SQL predicates (valid_at / invalid_at).',
      'Implemented three Graphiti-inspired maintenance algorithms: dynamic entity deduplication (rapidfuzz ≥85% auto-merge, 60–84% LLM contextual check, Shannon entropy filter), real-time contradiction resolution (cosine ≥0.35 setting invalid_at = reference_time), and NetworkX Louvain community summarization.',
      'Built an Agentic & Parallel Hybrid retrieval engine supporting QueryType classification (factual, temporal, causal, aggregation, comparison), asyncio.gather dual-branch execution, Reciprocal Rank Fusion (RRF), Maximal Marginal Relevance (MMR), and iterative LLM sufficiency loops.',
      'Generated and open-sourced a longitudinal Indonesian benchmark (100 multi-turn sessions, 1,143 turns, 3,150 annotated facts, 80 causal life events, and 100 multi-type evaluation queries) along with a live interactive showcase and 10-session React simulator.',
    ],
    features: [
      'Bi-temporal fact memory (valid_at & invalid_at) supporting non-destructive point-in-time queries directly in SurrealQL',
      'Dynamic entity deduplication via rapidfuzz + LLM disambiguation & NetworkX Louvain community detection',
      'Parallel Agentic + Vanilla Hybrid retrieval via asyncio.gather with RRF fusion, MMR diversification, and structured <FACTS> JSON context',
      'Unified multi-provider stack supporting Google Gemini, Novita AI, and HuggingFace embedders plus live interactive web showcase & 10-session simulator',
    ],
    impacts: [
      'Preserved chronological state evolution across 100 Indonesian multi-turn sessions without destructive fact overwriting, mitigating temporal hallucinations.',
      'Delivered an open-source reproducible longitudinal dataset (3,150 ground-truth facts, 100 evaluation queries) and live browser showcase at daruoktab.github.io/tempograph.',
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
  image: project.image ?? projectFallback,
  imageFit: project.imageFit ?? 'cover',
  details: project.description,
  category: project.category,
  gallery: project.galleryItems?.map((item) => item.src) ??
    project.gallery ?? [project.image ?? projectFallback],
  galleryItems: project.galleryItems,
  ownership: project.ownership ?? 'Personal Project',
  team: project.team ?? 'Independent Project',
  demoUrl: project.demoUrl ?? null,
  demoLabel: project.demoLabel,
  repositoryUrl: project.githubUrl ?? null,
  repoLabel: project.repoLabel,
  showcase: project.showcase,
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
