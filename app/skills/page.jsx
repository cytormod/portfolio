import Image from 'next/image';
import Skills from '../_components/Skills';
import { groups, evidence } from '../_lib/skills';
import { profile } from '../_lib/site';
import art from '@/art/skills.webp';

export const metadata = { title: 'Skills', description: `Tools ${profile.name} works with, each linked to the job, project or article where it was used.`, alternates: { canonical: '/skills' } };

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
      <Skills evidence={evidence} groups={groups} />
    </div></section>
  );
}
