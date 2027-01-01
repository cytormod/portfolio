import Link from 'next/link';
import { notFound } from 'next/navigation';
import Plate from '../../_components/Plate';
import { byUrl, projects } from '../../_lib/site';

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = projects.find(x => x.slug === slug);
  return p && { title: p.title, description: p.short, alternates: { canonical: `/projects/${slug}` } };
}

export default async function Project({ params }) {
  const { slug } = await params;
  const i = projects.findIndex(x => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i], next = projects[(i + 1) % projects.length], reading = p.reading.map(byUrl).filter(Boolean);
  return (
    <article className="band parchment entry"><div className="in">
      <p className="back"><Link href="/projects">All projects</Link></p>
      <div className="spread">
        <div className="left"><Plate project={p} caption /></div>
        <div className="right">
          <h1>{p.title}</h1>
          <p className="intro">{p.intro}</p>
          <dl>{p.facts.map(({ label: k, text: v }) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          {p.links.length
            ? <p className="acts">{p.links.map((l, n) => <a key={l.url} className={n ? 'btn line' : 'btn ink'} href={l.url}>{l.label}</a>)}</p>
            : <p className="nocode">The finished code for this one isn’t on GitHub yet. <Link href="/contact">Ask me</Link> if you’d like to see it.</p>}

          {p.steps.length > 0 && <h2>How it works</h2>}
          <ol className="steps">{p.steps.map(({ label: t, text: d }) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
          {p.note && <p className="aside">{p.note}</p>}

          {reading.length > 0 && <><h2>What I wrote about it</h2>
          <ul className="reading">{reading.map(a => <li key={a.url}><a href={a.url}>{a.title}</a></li>)}</ul></>}
        </div>
      </div>
      <p className="onward">Next in the guide: <Link href={`/projects/${next.slug}`}>{next.title}</Link></p>
    </div></article>
  );
}
