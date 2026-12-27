'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSyncExternalStore } from 'react';
import { nav } from '@/app/_lib/site';
import { flipLight } from '@/app/_lib/light';
import { setSound, soundOn, watchSound } from '@/app/_lib/sounds';

export default function Nav() {
  const path = usePathname();
  const sound = useSyncExternalStore(watchSound, soundOn, () => true);
  const soundLabel = sound ? 'Turn sound off' : 'Turn sound on';
  return (
    <nav aria-label="Main">
      <div className="in">
        <Link className="name" href="/">Sahil Gopani</Link>
        <div className="links-row">
          {nav.map(([href, label]) => (
            <Link key={href} href={href} aria-current={path === href ? 'page' : path.startsWith(`${href}/`) ? 'true' : undefined}>{label}</Link>
          ))}
        </div>
        <button id="sound" type="button" onClick={() => setSound(!sound)} aria-label={soundLabel} title={soundLabel}>
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor" />
            {sound ? <path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11" /> : <path d="M16 9.5l5 5M21 9.5l-5 5" />}
          </svg>
        </button>
        {/* CSS shows the right word, so the server never has to guess the visitor's mode */}
        <button id="light" type="button" onClick={() => flipLight()}>
          <span className="in-nox">Lumos</span><span className="in-lumos">Nox</span>
        </button>
      </div>
    </nav>
  );
}
