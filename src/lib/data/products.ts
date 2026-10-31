import productFallback from '$lib/assets/images/404.webp';

export const products = [
  {
    id: 'indonesian-sft-t5gemma-2',
    title: 'Indonesian SFT T5Gemma-2',
    category: 'Open-Weight Language Model',
    description:
      'Fine-tuned T5Gemma-2 model adapted via Supervised Fine-Tuning (SFT) and LoRA/PEFT for Indonesian conversational and question-answering workflows.',
    headline: 'Indonesian conversational & QA intelligence on compact open weights.',
    audience:
      'Indonesian AI developers, researchers, and teams building local-language NLP applications.',
    offer:
      'Indonesian SFT T5Gemma-2 provides open fine-tuned weights and documentation on Hugging Face, trained with parameter-efficient LoRA/PEFT and custom callbacks for strong Indonesian QA performance on accessible hardware.',
    features: [
      'Supervised Fine-Tuning (SFT) tailored for Indonesian dialogue and question answering.',
      'Parameter-efficient LoRA / PEFT adaptation for efficient inference and deployment.',
      'Published weights and ready-to-use Hugging Face documentation.',
    ],
    benefits: [
      'Run Indonesian-capable language models on modest GPU resources.',
      'Integrate open weights into custom RAG or conversational pipelines.',
      'Reproduce and extend parameter-efficient fine-tuning workflows.',
    ],
    tags: ['T5Gemma-2', 'LoRA / PEFT', 'Hugging Face'],
    status: 'Published on Hugging Face with model weights and usage documentation.',
    cta: 'Explore on Hugging Face',
    url: 'https://huggingface.co/',
    image: productFallback,
  },
  {
    id: 'urfinance',
    title: 'UrFinance',
    category: 'Multimodal AI Finance Assistant',
    description:
      'Personal finance tracking application using a Multimodal LLM to extract transaction details from receipt and invoice images via OCR.',
    headline: 'Turn receipt photos into structured financial insights.',
    audience: 'Individuals and small teams automating expense tracking from receipts and invoices.',
    offer:
      'Built as a Top 50 Finalist project at the Meta Hackathon, UrFinance combines Multimodal LLM OCR with a backend categorization pipeline to parse, classify, and summarize expenses automatically.',
    features: [
      'Multimodal LLM & OCR extraction from receipt and invoice images.',
      'Automated expense parsing and category classification.',
      'Structured financial summaries and spending reports.',
    ],
    benefits: [
      'Eliminate manual data entry from paper and digital receipts.',
      'Keep categorized expense histories organized automatically.',
      'Generate clear financial summaries from raw transaction images.',
    ],
    tags: ['Multimodal LLM', 'Receipt OCR', 'Expense Pipeline'],
    status: 'Meta Hackathon Top 50 Finalist prototype.',
    cta: 'View on GitHub',
    url: 'https://github.com/daruoktab',
    image: productFallback,
  },
  {
    id: 'fixu',
    title: 'FixU',
    category: 'AI Mental Health Screening',
    description:
      'Mental health screening application combining Neural Networks and Retrieval-Augmented Generation (RAG) with the Google Gemini API.',
    headline: 'Grounded AI screening and empathetic support.',
    audience:
      'Users seeking preliminary mental health screening and curated informational guidance.',
    offer:
      'Developed as a Bangkit Academy 2024 Distinction Capstone project, FixU pairs TensorFlow Neural Network screening models with a Gemini-powered RAG assistant that refines responses using user feedback.',
    features: [
      'TensorFlow Neural Network models for preliminary mental health screening.',
      'Retrieval-Augmented Generation (RAG) powered by the Google Gemini API.',
      'User feedback integration to continuously improve response relevance.',
    ],
    benefits: [
      'Combine structured ML screening with context-grounded generative responses.',
      'Reduce ungrounded advice through curated RAG knowledge retrieval.',
      'Continuously refine response quality based on user feedback.',
    ],
    tags: ['TensorFlow', 'Gemini API', 'RAG'],
    status: 'Bangkit Academy 2024 Distinction Capstone project.',
    cta: 'View on GitHub',
    url: 'https://github.com/daruoktab',
    image: productFallback,
  },
];

export type Product = (typeof products)[number];
