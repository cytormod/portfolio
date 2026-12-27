'use client';
import { cast } from '@/app/_lib/light';

export default function Spells() {
  return (
    <div className="pills" role="group" aria-label="Spells">
      {['Lumos', 'Nox', 'Revelio', 'Accio'].map(s => <button key={s} type="button" onClick={() => cast(s.toLowerCase())}>{s}</button>)}
    </div>
  );
}
