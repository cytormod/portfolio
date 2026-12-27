'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { nav } from '@/app/_lib/site';
import { flipLight } from '@/app/_lib/light';

export default function Nav() {
  const path = usePathname();
  return (
    <nav aria-label="Main">
      <div className="in">
        <Link className="name" href="/">Sahil Gopani</Link>
        <div className="links-row">
          {nav.map(([href, label]) => (
            <Link key={href} href={href} aria-current={path === href ? 'page' : path.startsWith(`${href}/`) ? 'true' : undefined}>{label}</Link>
          ))}
        </div>
        {/* CSS shows the right word, so the server never has to guess the visitor's mode */}
        <button id="light" type="button" onClick={() => flipLight()}>
          <span className="in-nox">Lumos</span><span className="in-lumos">Nox</span>
        </button>
      </div>
    </nav>
  );
}
