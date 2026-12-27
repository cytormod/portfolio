// To add an article, add one row: [title, slug, date, topic, short note]. Counts across the site update themselves.
const ROWS = [
  ['Week 5: Understanding RAG, from fundamentals to advanced techniques', 'week-5-of-ai-engineering-understanding', '2026-12-23', 'RAG', 'A one-page guide to the whole RAG week: embeddings, LangChain, evaluation and advanced retrieval.'],
  ['Advanced RAG, part 2: agentic retrieval and production engineering', 'week-5-day-5-part-2-advanced-rag', '2026-12-23', 'RAG', 'Query expansion, re-ranking, hierarchical RAG, graph RAG and agentic RAG, plus retries and reliability in production.'],
  ['Advanced RAG, part 1: architecture and engineering decisions', 'week-5-day-5-part-1-advanced-rag', '2026-12-22', 'RAG', 'Chunking and encoder experiments, LLM-made chunks, and why it retrieves 20 candidates before choosing 10.'],
  ['Evaluating RAG systems: from working demos to measurable performance', 'week-5-day-4-evaluating-rag-systems', '2026-12-22', 'RAG', 'Golden test sets, MRR, nDCG, recall and precision at K, keyword coverage and LLM-as-a-judge.'],
  ['Building a complete RAG pipeline with LangChain', 'week-5-day-3-building-a-complete', '2026-12-22', 'RAG', 'Ingest, chunk, embed and store in Chroma, then a LangChain retriever and LLM that answer from the context.'],
  ['Vector embeddings, vector databases and LangChain', 'week-5-day-2-vector-embeddings-vector', '2026-12-21', 'RAG', 'Document loaders, recursive text splitting, encoder models and visualising high-dimensional vectors.'],
  ['Understanding RAG, vector embeddings and semantic search', 'week-5-day-1-understanding-rag-vector', '2026-12-21', 'RAG', 'What RAG solves, why keyword lookup is not enough, and how encoder models differ from generators.'],
  ['LLM benchmarks, model evaluation and choosing the right model', 'day-15-20-understanding-llm-benchmarks', '2026-12-14', 'Open models', 'Benchmarks and their limits, contamination, leaderboards, and choosing a model for a business task.'],
  ['Quantization, NF4 and the LLaMA transformer architecture', 'day-14-understanding-quantization', '2026-12-05', 'Open models', 'Loading models in 4-bit NF4 with PyTorch and Transformers, then attention, RoPE and the MLP layers inside LLaMA.'],
  ['Tokenizers, token IDs and chat templates', 'day-13-understanding-tokenizers-token', '2026-12-02', 'Open models', 'How text reaches an LLM: encode, decode, special tokens, chat templates, base and instruct models.'],
  ['Exploring Hugging Face pipelines', 'day-12-exploring-hugging-face-pipelines', '2026-12-02', 'Open models', 'Sentiment, entity recognition, summarization, translation, image and audio generation with pipelines.'],
  ['Hugging Face, Google Colab and open-source models', 'day-11-understanding-hugging-face', '2026-12-01', 'Open models', 'Ollama compared with Transformers, GPUs on Colab, and transformers compared with diffusion models.'],
  ['Tools, tool calling, AI agents and multimodal assistants', 'day-10-understanding-tools-tool-calling', '2026-11-30', 'Agents', 'What a tool is, the full tool-calling flow, and what changes on the way from chatbot to agent.'],
  ['Tool calling and building functional AI assistants', 'week-2-day-4-understanding-tool-calling', '2026-11-29', 'Agents', 'The agentic loop, multiple tool calls and an airline assistant backed by SQLite.'],
  ['Building chatbots and the foundations of RAG', 'week-2-day-3-of-ai-engineering-building', '2026-11-27', 'LLM apps', 'System prompts, conversation history, a first look at RAG and an example from cybersecurity.'],
  ['Building AI applications with Gradio, APIs and Python generators', 'day-7-building-ai-applications-with', '2026-11-26', 'LLM apps', 'Gradio interfaces, callbacks, streaming with yield, and Chat Completions compared with Responses.'],
  ['Frontier models, reasoning, API routers and prompt caching', 'day-6-frontier-models-reasoning-api', '2026-11-24', 'LLM apps', 'Connecting several providers, routers and abstraction layers, prompt caching and hallucinations.'],
  ['Inference, prompt engineering and JSON outputs', 'day-5-inference-prompt-engineering', '2026-11-23', 'LLM apps', 'One-shot and multi-shot prompting, structured JSON output, streaming and a brochure generator.'],
  ['Transformers, tokens, context windows, memory and API costs', 'day-4-of-ai-engineering-understanding', '2026-11-22', 'LLM apps', 'Attention, parameters, mixture of experts, tokenization, the illusion of memory and what calls cost.'],
];

export const SUBSTACK = 'https://cytor.substack.com/';

export const articles = ROWS.map(([title, slug, date, topic, note]) => ({ title, slug, date, topic, note, url: `${SUBSTACK}p/${slug}` }));
export const topics = ['All', ...new Set(articles.map(a => a.topic))];
export const bySlug = slug => articles.find(a => a.slug === slug);
export const shortDate = d => new Date(`${d}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
