import Link from 'next/link';
import Hero from '../_components/Hero';
import Plate from '../_components/Plate';
import { count, profile, projects } from '../_lib/site';
import art from '@/art/projects.webp';

export const metadata = { title: 'Projects', description: `${count(projects.length)} AI projects by ${profile.name}: ${projects.slice(0, 4).map(p => p.title).join(', ')}.`.replace(/^./, c => c.toUpperCase()), alternates: { canonical: '/projects' } };
const LIGHT = [72, 52];

export default function Projects() {
  return <>
    <Hero small art={art} light={LIGHT} position="85% 50%" title="A field guide to what I’ve built">
      <p className="lead">Each AI project is recorded as the creature it behaves like. The habits are real; the wildlife is less so.</p>
    </Hero>
    <section className="band parchment"><div className="in">
      <ul className="guide">
        {projects.map(p => (
          <li key={p.slug}>
            <Plate project={p} />
            <h2><Link href={`/projects/${p.slug}`}>{p.title}</Link></h2>
            <p className="beast-name">{p.beast && `${p.beast}. `}{p.habit}</p>
            <p>{p.short}</p>
          </li>
        ))}
      </ul>
      <p className="credit">I built these while working through <a href="https://edwarddonner.com/2024/11/13/llm-engineering-resources/">Ed Donner’s LLM engineering course</a>, adapting the exercises to my own models and data. What I learned at each step is in <Link href="/journal">the journal</Link>.</p>
    </div></section>
  </>;
}
