export type Publication = {
  id: string;
  title: string;
  journal: string;
  url: string;
  badgeImage?: string;
  badgeLabel?: string;
  description: string;
  abstract: string;
  keywords: string[];
};

export const publications: Publication[] = [
  {
    id: 'prism-t5gemma2-4b-open-weights',
    title:
      'Prism-T5Gemma2-4B: Unifying Compressed Multimodal Reranking, Reverse-QWK Memory, and System-One Decisions on T5Gemma-2',
    journal: 'Hugging Face Model Hub — Open Weights & Technical Release',
    url: 'https://huggingface.co/daruokta/prism-t5gemma2-4b',
    badgeLabel: 'Open Weights · BF16 + NF4',
    description:
      'Unified non-autoregressive T5Gemma-2 4B-4B engine merging orthogonal KaLM-Reranker-V1-Large-R2 and Bongard-Mini adaptations with INTRA Reverse-QWK (870.4× cross-memory compression) and Hydragen LSE attention.',
    abstract:
      'Auditing all 1,327 tensors of google/t5gemma-2-4b-4b reveals that KaLM-Reranker-V1-Large-R2 and Bongard-Mini occupy nearly orthogonal weight subspaces (attention cosine 0.0013 encoder / 0.0007 decoder; 0% overlap across all 204 MLP tensors and 410 norms). Prism-T5Gemma2-4B exploits this geometry via Split Task Arithmetic (K1 + B_mlp0.5) to serve pointwise multi-granularity reranking (Lychee MEP r=16→2), listwise calibrated System-One decisions (choice, noul, score, judge_many, JEPA), and zero-shot SigLIP multimodal retrieval from a single cached offline encoder pass. Leveraging T5Gemma-2’s RoPE-free cross-attention keys, INTRA Reverse-QWK + MEP shrinks cross-memory up to 870.4× (142.61 MB → 0.16 MB per 1K tokens). Released openly in BF16 (15.05 GB) and 4-Bit NF4 (4.89 GB), verified on both multi-hop benchmarks and Indonesian TyDiQA locally on a 6 GB RTX 3060 Laptop GPU.',
    keywords: [
      'T5Gemma-2',
      'Task Arithmetic Merge',
      'Multimodal Reranking',
      'System-One Decision Model',
      'INTRA Reverse-QWK',
      'Lychee MEP',
      '4-Bit NF4',
    ],
  },
  {
    id: 'agentic-rag-temporal-knowledge-graph',
    title:
      'Agentic RAG System Integrating Temporal Knowledge Graphs for Long-Term Conversational Memory in Multi-Turn Chatbots',
    journal: 'Universitas Gadjah Mada — Undergraduate Research',
    url: 'https://github.com/daruoktab',
    badgeLabel: 'UGM Research',
    description:
      'Research on integrating Agentic Retrieval-Augmented Generation (RAG) with Temporal Knowledge Graphs to improve context retention and reduce factual hallucinations in Indonesian multi-turn dialogues.',
    abstract:
      'Multi-turn conversational AI systems frequently struggle with long-term memory retention and temporal state updates, leading to factual hallucinations over extended interactions. This research develops an Agentic RAG architecture integrated with Temporal Knowledge Graphs (TKGs) to dynamically capture, update, and retrieve time-aware relational facts across multi-turn conversations. Evaluated on Indonesian-language queries, the proposed system improves retrieval accuracy and long-horizon context retention while significantly mitigating factual hallucinations in Large Language Model responses.',
    keywords: [
      'Agentic RAG',
      'Temporal Knowledge Graphs',
      'Conversational Memory',
      'Hallucination Mitigation',
      'Indonesian NLP',
    ],
  },
  {
    id: 'indonesian-sft-t5gemma-2-huggingface',
    title: 'Indonesian SFT T5Gemma-2: Parameter-Efficient Supervised Fine-Tuning for Indonesian QA',
    journal: 'Hugging Face Model Hub',
    url: 'https://huggingface.co/',
    badgeLabel: 'Open Weights',
    description:
      'Fine-tuned T5Gemma-2 model weights and technical documentation for Indonesian conversational and question-answering tasks using LoRA/PEFT.',
    abstract:
      'Adapting modern sequence-to-sequence and decoder language models to underrepresented languages on constrained hardware requires careful parameter-efficient optimization. This release presents Indonesian SFT T5Gemma-2, fine-tuned via Supervised Fine-Tuning (SFT) with Low-Rank Adaptation (LoRA / PEFT) and custom training callbacks to strengthen Indonesian conversational fluency and question-answering accuracy. Model weights and usage documentation are published openly on Hugging Face.',
    keywords: [
      'T5Gemma-2',
      'Supervised Fine-Tuning',
      'LoRA / PEFT',
      'Indonesian LLM',
      'Hugging Face',
    ],
  },
];
