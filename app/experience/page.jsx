import Hero from '../_components/Hero';
import Expedition from '../_components/Expedition';
import Achievement from '../_components/Achievement';
import { buildMap } from '../_lib/map';
import { achievements, and, countries, entries, places, profile } from '../_lib/site';
import art from '@/art/experience.webp';

export const metadata = { title: 'Experience', description: `Where ${profile.name} has worked and studied: ${and([...new Set(entries.map(e => e.at).filter(Boolean))])}.`, alternates: { canonical: '/experience' } };
const LIGHT = [76, 42];

export default function Page() {
  return <>
    <Hero small art={art} light={LIGHT} position="85% 45%" title="The expedition so far">
      <p className="lead">Studies and work in {and(countries(places))}. Choose a place on the map to find its entry.</p>
      <div className="acts"><a className="btn" href={profile.cvEn}>View my CV</a></div>
    </Hero>
    <section className="band parchment"><div className="in"><Expedition places={places} map={buildMap(places)} /></div></section>
    {achievements.length > 0 && <section className="band"><div className="in">
      <h2>Achievements</h2>
      <ul className="deeds">{achievements.map((a, i) => <li key={i}><Achievement {...a} /></li>)}</ul>
    </div></section>}
  </>;
}
