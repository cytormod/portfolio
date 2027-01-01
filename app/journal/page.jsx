import Hero from '../_components/Hero';
import Ask from '../_components/Ask';
import Articles from '../_components/Articles';
import { articles, entries, profile } from '../_lib/site';
import { notes } from '../_lib/notes';
import art from '@/art/journal.webp';

export const metadata = { title: 'Journal', description: `Articles by ${profile.name} on ${[...new Set(articles.map(a => a.topic))].join(', ')}, with a small search engine that answers questions about the work.`, alternates: { canonical: '/journal' } };
const tries = [...entries.filter(e => e.at).slice(0, 1).map(e => `What did you do at ${e.at.replace(/ GmbH$/, '')}?`), 'Have you trained a model?', 'Security experience', 'Which languages do you speak?'];
const LIGHT = [82, 48];

export default function Page() {
  return <>
    <Hero small art={art} light={LIGHT} position="90% 45%" title="The field journal">
      <p className="lead">I write up what I learn on <a href={profile.blog}>Substack</a>.</p>
    </Hero>
    <section className="band"><div className="in duo">
      <div id="ask">
        <h2>Ask the journal</h2>
        <p className="lead">Type a question about my work. The search finds the three best-matching notes.</p>
        <Ask notes={notes} tries={tries} />
      </div>
      <div>
        <h2>Every article</h2>
        <Articles articles={articles} />
      </div>
    </div></section>
  </>;
}
