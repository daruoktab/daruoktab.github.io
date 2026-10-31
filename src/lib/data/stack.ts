export type PortfolioTechStackItem = {
  name: string;
  iconName: string;
  category: 'Language' | 'Framework' | 'Tool' | 'Cloud';
};

export const STACK_CONTENT: PortfolioTechStackItem[] = [
  // Language & Scripting
  { name: 'Python', iconName: 'python', category: 'Language' },
  { name: 'SQL', iconName: 'postgresql', category: 'Language' },
  { name: 'Bash', iconName: 'gnubash', category: 'Language' },

  // AI, LLM & Backend Frameworks
  { name: 'FastAPI', iconName: 'fastapi', category: 'Framework' },
  { name: 'TensorFlow', iconName: 'tensorflow', category: 'Framework' },
  { name: 'PyTorch', iconName: 'pytorch', category: 'Framework' },
  { name: 'Hugging Face', iconName: 'huggingface', category: 'Framework' },
  { name: 'Google Gemini API', iconName: 'googlegemini', category: 'Framework' },
  { name: 'LangChain', iconName: 'langchain', category: 'Framework' },
  { name: 'Model Context Protocol', iconName: 'modelcontextprotocol', category: 'Framework' },

  // Data, Vector DB & Tools
  { name: 'Pandas', iconName: 'pandas', category: 'Tool' },
  { name: 'NumPy', iconName: 'numpy', category: 'Tool' },
  { name: 'Qdrant', iconName: 'qdrant', category: 'Tool' },
  { name: 'Git', iconName: 'git', category: 'Tool' },
  { name: 'GitHub', iconName: 'github', category: 'Tool' },
  { name: 'Linux', iconName: 'linux', category: 'Tool' },
];
