import Image from 'next/image';
import Link from 'next/link';
import Hero from './_components/Hero';
import { ArticleRows } from './_components/Articles';
import { articles } from './_lib/articles';
import { projects } from './_lib/projects';
import { site } from './_lib/site';
import home from '@/art/home.webp';
import projectsArt from '@/art/projects.webp';
import journalArt from '@/art/journal.webp';
import experienceArt from '@/art/experience.webp';
import skillsArt from '@/art/skills.webp';
import contactArt from '@/art/contact.webp';

const HOME_LIGHT = [76, 38];
const COUNT = ['none', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const doors = [
  { href: '/projects', title: 'Projects', text: `A field guide to ${COUNT[projects.length] ?? projects.length} AI projects, each drawn as the creature it behaves like.`, art: projectsArt, at: '82% 75%', zoom: 1.4, big: true },
  { href: '/journal', title: 'Journal', text: 'What I learned at each step, and a search that answers questions about me.', art: journalArt, at: '96% 45%', zoom: 1.35, big: true },
  { href: '/experience', title: 'Experience', text: 'Work and studies in Russia, India and Germany.', art: experienceArt, at: '88% 45%', zoom: 1.2 },
  { href: '/skills', title: 'Skills', text: 'Pick a tool and see where I used it.', art: skillsArt, at: '50% 50%' },
  { href: '/contact', title: 'Contact', text: 'Send an owl, or an email. Both CVs are here.', art: contactArt, at: '92% 50%', zoom: 1.2 },
];

export const metadata = { alternates: { canonical: '/' } };

export default function Home() {
  return <>
    <Hero art={home} light={HOME_LIGHT} position="80% 50%" title="Sahil Gopani">
      <p className="role">AI engineer and software developer</p>
      <p className="lead">I build retrieval systems and LLM applications, on top of more than three years of shipping PHP, Python and JavaScript. I’m also studying for an MSc in Artificial Intelligence at BTU Cottbus-Senftenberg.</p>
      <div className="acts"><Link className="btn" href="/projects">See my projects</Link><a className="btn ghost" href={site.cvEn}>View my CV</a></div>
    </Hero>

    <section className="band sofar"><p className="in">
      So far I’ve published <Link href="/projects/product-price-dataset">820,000 product records</Link> as a training dataset, put around <Link href="/experience">500 rates and tariffs</Link> in place across Europe at nextbike, and written <Link href="/journal">{articles.length} articles</Link> on AI engineering.
    </p></section>

    <section className="band doors-band" aria-label="Explore the site"><div className="in doors">
      {doors.map(d => (
        <Link key={d.href} href={d.href} className={d.big ? 'door big' : 'door'}>
          <span className="view"><Image src={d.art} alt="" fill placeholder="blur" sizes={d.big ? '(max-width:760px) 100vw, 600px' : '(max-width:760px) 100vw, 400px'} style={{ objectPosition: d.at, transformOrigin: d.at, '--zoom': d.zoom }} /></span>
          <h2>{d.title}</h2>
          <p>{d.text}</p>
        </Link>
      ))}
    </div></section>

    <section className="band latest"><div className="in">
      <h2>Latest from the journal</h2>
      <ArticleRows rows={articles.slice(0, 3)} />
      <p><Link className="go" href="/journal">Read all {articles.length} articles</Link></p>
    </div></section>
  </>;
}
