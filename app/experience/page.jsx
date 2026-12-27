import Hero from '../_components/Hero';
import Expedition from '../_components/Expedition';
import { site } from '../_lib/site';
import art from '@/art/experience.webp';

export const metadata = { title: 'Experience', description: 'Software development at nextbike, CIFS-CODE and Trigger-Solution, and an MSc in Artificial Intelligence at BTU Cottbus-Senftenberg.', alternates: { canonical: '/experience' } };
const LIGHT = [76, 42];

export default function Page() {
  return <>
    <Hero small art={art} light={LIGHT} position="85% 45%" title="The expedition so far">
      <p className="lead">Studies and work in Russia, India and Germany. Choose a place on the map to find its entry.</p>
      <div className="acts"><a className="btn" href={site.cvEn}>View my CV</a></div>
    </Hero>
    <section className="band parchment"><div className="in"><Expedition /></div></section>
  </>;
}
