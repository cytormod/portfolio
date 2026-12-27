// The retrieval half of RAG: BM25 over short notes, run in the visitor's browser. No server and no LLM.
import { articles } from './articles';

// [title, text, link, link label]
const FACTS = [
  ['RAG knowledge worker', 'Sahil built a RAG pipeline with LangChain and Chroma over a 76-document sample knowledge base: 413 chunks embedded as 384-dimension vectors.', '/projects/rag-knowledge-worker', 'See the project'],
  ['Advanced retrieval', 'The advanced RAG version rewrites the question, retrieves 20 candidates, then an LLM re-ranks them and keeps the best 10. Rate limits are handled with Tenacity retries.', '/projects/rag-knowledge-worker', 'See the project'],
  ['Evaluating RAG', 'Retrieval is measured with MRR, nDCG and keyword coverage over 150 test questions. Answers are scored by an LLM judge for accuracy, completeness and relevance.', '/projects/rag-knowledge-worker', 'See the project'],
  ['Training dataset', 'Sahil curated and published a Hugging Face dataset of 820,000 product records with prices: 800,000 training, 10,000 validation and 10,000 test rows, sampled from 1.4 million deduplicated items.', '/projects/product-price-dataset', 'See the project'],
  ['Model training', 'The dataset is ready for training a price prediction model. Model training and fine-tuning are the current step, so no trained model has been published yet.', '/projects/product-price-dataset', 'See the project'],
  ['Airline assistant', 'A multimodal AI agent with tool calling: it looks up ticket prices in SQLite, generates a destination image and speaks its replies. Built with Gemini and Gradio.', '/projects/airline-assistant', 'See the project'],
  ['Code porter', 'A Gradio tool that asks an LLM to rewrite Python as fast C++ or Rust, then compiles and runs the result to compare models.', '/projects/python-porter', 'See the project'],
  ['Meeting minutes', 'Whisper transcribes the audio, then Llama 3.2 3B, loaded in 4-bit NF4 quantization, writes minutes with action items and owners.', '/projects/meeting-minutes', 'See the project'],
  ['Multi-model assistant', 'A technical question and answer app that switches between Gemini, OpenRouter and a local Ollama model, with streaming and tool use.', '/projects/multi-model-assistant', 'See the project'],
  ['nextbike', 'Software Developer at nextbike in Leipzig, Germany, from March 2025 to November 2026. PHP development, automation scripts, SQL, cron jobs and Grafana.', '/experience', 'See my experience'],
  ['Pricing at nextbike', 'At nextbike Sahil implemented around 500 rates and tariffs for brands and partners in several European countries.', '/experience', 'See my experience'],
  ['Automation and data at nextbike', 'Wrote scripts and SQL queries that updated tens of thousands of customer records, and analysed the data in Grafana.', '/experience', 'See my experience'],
  ['Security experience', 'Contributed to a team project integrating MISP threat intelligence at nextbike. Also knows Falco, Sysdig, OWASP ZAP and Wireshark for security work.', '/skills', 'See my skills'],
  ['CIFS-CODE', 'Full-stack Software Developer at CIFS-CODE in Surat, India, from March 2023 to May 2024. Secure authentication flows and end-to-end API integration.', '/experience', 'See my experience'],
  ['Trigger-Solution', 'Software Developer at Trigger-Solution in Novocherkassk, Russia, from August 2020 to March 2022. Lead developer on JavaScript products for mainly US-based B2B clients, with a reusable component package.', '/experience', 'See my experience'],
  ['Education', 'MSc in Artificial Intelligence at BTU Cottbus-Senftenberg, in progress. BSc in Computer Science and Engineering from Platov South-Russian State Polytechnic University, 2019 to 2023.', '/experience', 'See my experience'],
  ['Languages spoken', 'English C2, Russian C1 and German A1, working towards German B1.', '/contact', 'Get in touch'],
  ['Programming skills', 'Python, PHP, JavaScript, Node.js and React, with MySQL and PostgreSQL databases. Tools include Git, GitHub, Jira, Miro and Postman.', '/skills', 'See my skills'],
  ['LLM stack', 'LangChain, Chroma, Hugging Face Transformers, PyTorch, Gradio, LiteLLM, Ollama, OpenRouter, and the Gemini and OpenAI APIs.', '/skills', 'See my skills'],
  ['Contact', 'Email sahil.gopani1502@gmail.com to hire Sahil or talk about a job. Based in Cottbus, Germany. LinkedIn and GitHub are linked on the contact page.', '/contact', 'Get in touch'],
];

const STOP = new Set('a an and are as at be been by can did do does for from had has have he his her how i in is it its me my of on or she so tell that the their them they this to was were what when where which who why with you your sahil gopani about any know knows use used'.split(' '));
const SAME = { ai: 'llm', llms: 'llm', job: 'developer', work: 'developer', worked: 'developer', experience: 'developer', study: 'msc', studies: 'msc', studied: 'msc', degree: 'msc', university: 'msc', hire: 'email', reach: 'email', speak: 'language', spoken: 'language', languages: 'language', agents: 'agent', agentic: 'agent', trained: 'train', training: 'train', evaluated: 'evaluate', evaluating: 'evaluate', evaluation: 'evaluate', measure: 'evaluate', measured: 'evaluate', embeddings: 'embed', embedded: 'embed', embedding: 'embed', vectors: 'vector', databases: 'database', db: 'database', quantization: 'quantize', quantized: 'quantize', tariffs: 'price', prices: 'price', pricing: 'price', rates: 'price' };
const stem = w => (Object.hasOwn(SAME, w) && SAME[w]) || (w.length > 4 ? w.replace(/(?<!s)s$/, '') : w);
const words = s => s.toLowerCase().replace(/[^a-z0-9+#.\- ]/g, ' ').split(/[\s.\-]+/).filter(w => w && !STOP.has(w)).map(stem);
export const notes = [
  ...FACTS.map(([title, text, url, label]) => ({ title, text, url, label, boost: 1.5 })),
  ...articles.map(a => ({ title: a.title, text: a.note, url: a.url, label: 'Read the article', boost: 1 })),
].map(n => ({ ...n, terms: [...words(n.title), ...words(n.title), ...words(n.text)] }));

const avg = notes.reduce((t, n) => t + n.terms.length, 0) / notes.length;
const df = new Map();
notes.forEach(n => new Set(n.terms).forEach(t => df.set(t, (df.get(t) || 0) + 1)));

export function search(question) {
  const terms = [...new Set(words(question))];
  return notes.map(n => {
    let score = 0;
    const hit = [];
    for (const t of terms) {
      const f = n.terms.filter(x => x === t).length;
      if (!f) continue;
      hit.push(t);
      score += Math.log(1 + (notes.length - df.get(t) + .5) / (df.get(t) + .5)) * f * 2.2 / (f + 1.2 * (.25 + .75 * n.terms.length / avg));
    }
    return { title: n.title, text: n.text, url: n.url, label: n.label, score: score * n.boost, hit };
  }).filter(n => n.score > 0).sort((a, b) => b.score - a.score).slice(0, 3);
}
