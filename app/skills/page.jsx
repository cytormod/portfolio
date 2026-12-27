import Image from 'next/image';
import Skills from '../_components/Skills';
import { groups, evidence, clean, isPaid } from '../_lib/skills';
import art from '@/art/skills.webp';

export const metadata = { title: 'Skills', description: 'Tools Sahil Gopani works with, from LangChain and RAG evaluation to PHP and SQL, each linked to the job, project or article where it was used.', alternates: { canonical: '/skills' } };

export default function Page() {
  return (
    <section className="band skills-page"><div className="in">
      <header className="opening">
        <div>
          <h1>What’s in the case</h1>
          <p className="lead">Pick a skill to see where I used it. Gold ones come from paid work. The outlined ones come from my AI projects, studies and practice.</p>
        </div>
        <Image src={art} alt="" placeholder="blur" sizes="(max-width:760px) 100vw, 420px" preload />
      </header>
      <Skills evidence={evidence} groups={groups.map(g => ({ ...g, skills: g.skills.map(s => ({ name: clean(s), paid: isPaid(s) })) }))} />
    </div></section>
  );
}
