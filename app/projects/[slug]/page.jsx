import Link from 'next/link';
import { notFound } from 'next/navigation';
import Plate from '../../_components/Plate';
import { projects } from '../../_lib/projects';
import { bySlug } from '../../_lib/articles';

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
  const p = projects[i], next = projects[(i + 1) % projects.length];
  return (
    <article className="band parchment entry"><div className="in">
      <p className="back"><Link href="/projects">All projects</Link></p>
      <div className="spread">
        <div className="left"><Plate project={p} caption /></div>
        <div className="right">
          <h1>{p.title}</h1>
          <p className="intro">{p.intro}</p>
          <dl>{p.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          {p.code
            ? <p className="acts"><a className="btn ink" href={p.code}>{p.codeLabel}</a>{p.more && <a className="btn line" href={p.more[0]}>{p.more[1]}</a>}</p>
            : <p className="nocode">The finished code for this one isn’t on GitHub yet. <Link href="/contact">Ask me</Link> if you’d like to see it.</p>}

          <h2>How it works</h2>
          <ol className="steps">{p.steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
          {p.note && <p className="aside">{p.note}</p>}

          <h2>What I wrote about it</h2>
          <ul className="reading">{p.reading.map(bySlug).map(a => <li key={a.slug}><a href={a.url}>{a.title}</a></li>)}</ul>
        </div>
      </div>
      <p className="onward">Next in the guide: <Link href={`/projects/${next.slug}`}>{next.title}</Link></p>
    </div></article>
  );
}
