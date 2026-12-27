import { projects } from './projects';
import { jobs } from './experience';
import { bySlug } from './articles';

// A name starting with * was used in paid work.
export const groups = [
  { title: 'Retrieval and RAG', note: 'Finding the right page before answering', wide: true, skills: ['LangChain', 'Chroma', 'Vector embeddings', 'Semantic search', 'Chunking', 'Query rewriting', 'Re-ranking', 'MRR and nDCG', 'LLM-as-a-judge'] },
  { title: 'LLM applications', note: 'Models that do something useful', wide: true, skills: ['Prompt engineering', 'Tool calling', 'AI agents', 'Structured outputs', 'Streaming', 'Prompt caching', 'Gradio', 'LiteLLM', 'OpenRouter', 'Gemini API', 'OpenAI API'] },
  { title: 'Open models', note: 'Raised at home', skills: ['Hugging Face', 'Transformers', 'PyTorch', 'Ollama', 'Tokenizers', '4-bit quantization'] },
  { title: 'Data and training', note: 'Fine-tuning is the current study', skills: ['*SQL', '*Grafana', 'Dataset curation', 'Hugging Face Hub', 'Pandas', 'Fine-tuning (learning)'] },
  { title: 'Security', note: 'Handle with gloves', skills: ['*MISP', 'Falco', 'Sysdig', 'OWASP ZAP', 'Wireshark'] },
  { title: 'Software development', note: 'Three-plus years in the wild', full: true, skills: ['*PHP', '*Python', '*JavaScript', '*Node.js', '*React', '*API integration', '*Authentication flows', '*MySQL', '*PostgreSQL', '*Cron jobs', '*Git and GitHub', '*Jira', '*Postman', '*Miro'] },
];

const READING = {
  'Prompt caching': ['day-6-frontier-models-reasoning-api'],
  'OpenAI API': ['day-7-building-ai-applications-with'],
  'Structured outputs': ['day-5-inference-prompt-engineering'],
  'Tokenizers': ['day-13-understanding-tokenizers-token'],
  '4-bit quantization': ['day-14-understanding-quantization'],
  'LangChain': ['week-5-day-3-building-a-complete'],
  'Vector embeddings': ['week-5-day-2-vector-embeddings-vector'],
  'Semantic search': ['week-5-day-1-understanding-rag-vector'],
  'Chunking': ['week-5-day-5-part-1-advanced-rag'],
  'Re-ranking': ['week-5-day-5-part-2-advanced-rag'],
  'MRR and nDCG': ['week-5-day-4-evaluating-rag-systems'],
  'LLM-as-a-judge': ['week-5-day-4-evaluating-rag-systems'],
  'Tool calling': ['day-10-understanding-tools-tool-calling'],
  'AI agents': ['week-2-day-4-understanding-tool-calling'],
  'Gradio': ['day-7-building-ai-applications-with'],
  'Transformers': ['day-14-understanding-quantization'],
  'Hugging Face': ['day-12-exploring-hugging-face-pipelines'],
};

export const isPaid = s => s.startsWith('*');
export const clean = s => s.replace('*', '');

export const evidence = Object.fromEntries(groups.flatMap(g => g.skills).map(raw => {
  const name = clean(raw);
  return [name, {
    paid: isPaid(raw),
    jobs: jobs.filter(j => j.skills.includes(name)).map(j => j.at),
    projects: projects.filter(p => p.skills.includes(name)).map(p => ({ slug: p.slug, title: p.title })),
    articles: (READING[name] || []).map(s => { const a = bySlug(s); return { title: a.title, url: a.url }; }),
  }];
}));
