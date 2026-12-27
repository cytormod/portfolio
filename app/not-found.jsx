import Image from 'next/image';
import Link from 'next/link';
import snaffler from '@/art/snaffler.webp';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className="band lost"><div className="in">
      <Image src={snaffler} alt="A small furry creature holding a gold coin" sizes="420px" />
      <h1>The Snaffler took this page</h1>
      <p className="lead">There’s nothing at this address. Everything else is still in the case.</p>
      <p className="acts"><Link className="btn" href="/">Go to the start</Link><Link className="btn ghost" href="/projects">See my projects</Link></p>
    </div></section>
  );
}
