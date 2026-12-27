'use client';
import { useSyncExternalStore } from 'react';
import { cast } from '@/app/_lib/light';
import { setSound, soundOn, watchSound } from '@/app/_lib/sounds';

export default function Spells() {
  const on = useSyncExternalStore(watchSound, soundOn, () => true);
  return (
    <div className="pills" role="group" aria-label="Spells and sound">
      {['Lumos', 'Nox', 'Revelio', 'Accio'].map(s => <button key={s} type="button" onClick={() => cast(s.toLowerCase())}>{s}</button>)}
      <button type="button" onClick={() => setSound(!on)}>{on ? 'Turn sound off' : 'Turn sound on'}</button>
    </div>
  );
}
