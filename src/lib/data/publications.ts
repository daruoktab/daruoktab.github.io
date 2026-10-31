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
