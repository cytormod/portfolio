// Content used by the article list and by "Ask the journal".
// To add an article, add one row to ARTICLES: [title, slug, date, topic, short note].
const SUBSTACK = 'https://cytor.substack.com/p/';

const ARTICLES = [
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

const REPO = 'https://github.com/cytormod/AI_Engineering_Projects/tree/main/1st%20Proj/llm_engineering_self/';
const HF = 'https://huggingface.co/datasets/cytor/Automotive_Electronics';

// [title, text, link, link label]
const FACTS = [
  ['RAG knowledge worker', 'Sahil built a RAG pipeline with LangChain and Chroma over a 76-document sample knowledge base: 413 chunks embedded as 384-dimension vectors.', REPO + 'Week5', 'View the code'],
  ['Advanced retrieval', 'The advanced RAG version rewrites the question, retrieves 20 candidates, then an LLM re-ranks them and keeps the best 10. Rate limits are handled with Tenacity retries.', REPO + 'Week5', 'View the code'],
  ['Evaluating RAG', 'Retrieval is measured with MRR, nDCG and keyword coverage over 150 test questions. Answers are scored by an LLM judge for accuracy, completeness and relevance.', REPO + 'Week5', 'View the code'],
  ['Training dataset', 'Sahil curated and published a Hugging Face dataset of 820,000 product records with prices: 800,000 training, 10,000 validation and 10,000 test rows, sampled from 1.4 million deduplicated items.', HF, 'Open the dataset'],
  ['Model training', 'The dataset is ready for training a price prediction model. Model training and fine-tuning are the current step, so no trained model has been published yet.', '#field-guide', 'See the project'],
  ['Airline assistant', 'A multimodal AI agent with tool calling: it looks up ticket prices in SQLite, generates a destination image and speaks its replies. Built with Gemini and Gradio.', REPO + 'Week2', 'View the code'],
  ['Code porter', 'A Gradio tool that asks an LLM to rewrite Python as fast C++ or Rust, then compiles and runs the result to compare models.', REPO + 'Week4', 'View the code'],
  ['Meeting minutes', 'Whisper transcribes the audio, then Llama 3.2 3B, loaded in 4-bit NF4 quantization, writes minutes with action items and owners.', REPO + 'Week3', 'View the code'],
  ['Multi-model assistant', 'A technical question and answer app that switches between Gemini, OpenRouter and a local Ollama model, with streaming and tool use.', REPO + 'Week2', 'View the code'],
  ['nextbike', 'Software Developer at nextbike in Leipzig, Germany, from March 2025 to November 2026. PHP development, automation scripts, SQL, cron jobs and Grafana.', '#expedition', 'See the expedition'],
  ['Pricing at nextbike', 'At nextbike Sahil implemented around 500 rates and tariffs for brands and partners in several European countries.', '#expedition', 'See the expedition'],
  ['Automation and data at nextbike', 'Wrote scripts and SQL queries that updated tens of thousands of customer records, and analysed the data in Grafana.', '#expedition', 'See the expedition'],
  ['Security experience', 'Contributed to a team project integrating MISP threat intelligence at nextbike. Also knows Falco, Sysdig, OWASP ZAP and Wireshark for security work.', '#case', 'See the skills'],
  ['CIFS-CODE', 'Full-stack Software Developer at CIFS-CODE in Surat, India, from March 2023 to May 2024. Secure authentication flows and end-to-end API integration.', '#expedition', 'See the expedition'],
  ['Trigger-Solution', 'Software Developer at Trigger-Solution in Novocherkassk, Russia, from August 2020 to March 2022. Lead developer on JavaScript products for mainly US-based B2B clients, with a reusable component package.', '#expedition', 'See the expedition'],
  ['Education', 'MSc in Artificial Intelligence at BTU Cottbus-Senftenberg, in progress. BSc in Computer Science and Engineering from Platov South-Russian State Polytechnic University, 2019 to 2023.', '#expedition', 'See the expedition'],
  ['Languages spoken', 'English C2, Russian C1 and German A1, working towards German B1.', '#contact', 'Get in touch'],
  ['Programming skills', 'Python, PHP, JavaScript, Node.js and React, with MySQL and PostgreSQL databases. Tools include Git, GitHub, Jira, Miro and Postman.', '#case', 'See the skills'],
  ['LLM stack', 'LangChain, Chroma, Hugging Face Transformers, PyTorch, Gradio, LiteLLM, Ollama, OpenRouter, and the Gemini and OpenAI APIs.', '#case', 'See the skills'],
  ['Contact', 'Email sahil.gopani1502@gmail.com to hire Sahil or talk about a job. Based in Cottbus, Germany. LinkedIn and GitHub are linked below.', '#contact', 'Get in touch'],
];
