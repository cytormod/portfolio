import Hero from '../_components/Hero';
import Ask from '../_components/Ask';
import Articles from '../_components/Articles';
import { site } from '../_lib/site';
import art from '@/art/journal.webp';

export const metadata = { title: 'Journal', description: 'Articles by Sahil Gopani on RAG, embeddings, open models and AI agents, with a small search engine that answers questions about the work.', alternates: { canonical: '/journal' } };
const LIGHT = [82, 48];

export default function Page() {
  return <>
    <Hero small art={art} light={LIGHT} position="90% 45%" title="The field journal">
      <p className="lead">I write up what I learn on <a href={site.substack}>Substack</a>, from tokens to agentic retrieval.</p>
    </Hero>
    <section className="band"><div className="in duo">
      <div id="ask">
        <h2>Ask the journal</h2>
        <p className="lead">Type a question about my work. The search finds the three best-matching notes.</p>
        <Ask />
      </div>
      <div>
        <h2>Every article</h2>
        <Articles />
      </div>
    </div></section>
  </>;
}
