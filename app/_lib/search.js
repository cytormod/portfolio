// The retrieval half of RAG: BM25 over short notes, run in the visitor's browser. No server and no LLM.
const STOP = new Set('a an and are as at be been by can did do does for from had has have he his her how i in is it its me my of on or she so tell that the their them they this to was were what when where which who why with you your sahil gopani about any know knows use used'.split(' '));
const SAME = { ai: 'llm', llms: 'llm', job: 'developer', work: 'developer', worked: 'developer', experience: 'developer', study: 'msc', studies: 'msc', studied: 'msc', degree: 'msc', university: 'msc', hire: 'email', reach: 'email', speak: 'language', spoken: 'language', languages: 'language', agents: 'agent', agentic: 'agent', trained: 'train', training: 'train', evaluated: 'evaluate', evaluating: 'evaluate', evaluation: 'evaluate', measure: 'evaluate', measured: 'evaluate', embeddings: 'embed', embedded: 'embed', embedding: 'embed', vectors: 'vector', databases: 'database', db: 'database', quantization: 'quantize', quantized: 'quantize', tariffs: 'price', prices: 'price', pricing: 'price', rates: 'price' };
const stem = w => (Object.hasOwn(SAME, w) && SAME[w]) || (w.length > 4 ? w.replace(/(?<!s)s$/, '') : w);
const words = s => s.toLowerCase().replace(/[^a-z0-9+#.\- ]/g, ' ').split(/[\s.\-]+/).filter(w => w && !STOP.has(w)).map(stem);

// Adds word counts to plain { title, text, url, label, more } notes. `more` is searched but not shown.
export function index(list) {
  const notes = list.map(n => ({ ...n, terms: [...words(n.title), ...words(n.title), ...words(n.text), ...words(n.more || '')] }));
  const df = new Map();
  notes.forEach(n => new Set(n.terms).forEach(t => df.set(t, (df.get(t) || 0) + 1)));
  return { notes, df, avg: notes.reduce((t, n) => t + n.terms.length, 0) / notes.length };
}

export function search({ notes, df, avg }, question) {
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
