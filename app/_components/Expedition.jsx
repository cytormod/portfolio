'use client';
import { useRef, useState } from 'react';
import { places } from '@/app/_lib/experience';

export default function Expedition() {
  const [on, setOn] = useState(null);
  const stops = useRef({});
  const go = id => { setOn(id); stops.current[id]?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };

  return <>
    <svg className="map" viewBox="0 0 1000 520" role="group" aria-label="Map of the four places, plotted by latitude and longitude">
      <g className="grid"><path d="M110 20v480M230 20v480M350 20v480M470 20v480M590 20v480M710 20v480M830 20v480M950 20v480M20 136h960M20 243h960M20 350h960M20 457h960"/><rect x="12" y="12" width="976" height="496" rx="6" strokeWidth="3"/></g>
    <g className="deg"><text x="236" y="500">20° E</text><text x="476" y="500">40° E</text><text x="716" y="500">60° E</text><text x="26" y="130">50° N</text><text x="26" y="237">40° N</text><text x="26" y="344">30° N</text></g>
    <g fill="none" stroke="#a68e58" strokeWidth="7" strokeLinecap="round"><path d="M250 410c18-46 54-46 72 0M338 410c14-34 40-34 54 0M408 410c10-22 26-22 36 0M250 410c-10-36-36-48-58-34"/></g><path d="M192 366l-24 12 24 12Z" fill="#a68e58"/><path d="M230 420q12-10 24 0t24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0" fill="none" stroke="#a68e58" strokeWidth="3"/>
    <g transform="translate(884 116)"><circle r="54" fill="none" stroke="#54431f" strokeWidth="3"/><path d="M0-68 12-12 68 0 12 12 0 68-12 12-68 0-12-12Z" fill="#54431f"/><path d="M0-68 12-12 0 0ZM68 0 12 12 0 0ZM0 68-12 12 0 0ZM-68 0-12-12 0 0Z" fill="#dcae55"/></g>
    <path className="route" d="M471 164C600 190 760 300 864 444M864 444C640 400 330 260 162 117M162 117l-24 4"/>
      {places.map(({ id, name, pin, label }) => (
        <g key={id} className={on === id ? 'pin on' : 'pin'} tabIndex={0} role="button" aria-label={`Show ${name}`}
          onClick={() => go(id)}
          onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(id); } }}>
          <circle cx={pin[0]} cy={pin[1]} r="12" />
          <text className="place" x={label[0]} y={label[1]} textAnchor={label[2]}>{name.split(',')[0]}</text>
        </g>
      ))}
    </svg>
    <ol className="stops">
      {places.map(p => (
        <li key={p.id} ref={el => { stops.current[p.id] = el; }} className={on === p.id ? 'on' : undefined} onPointerEnter={() => setOn(p.id)}>
          <h2>{p.name}</h2>
          {p.entries.map(e => (
            <div key={e.role}>
              <h3>{e.at ? `${e.role}, ${e.at}` : e.role}</h3>
              <p className="when">{e.when}</p>
              {e.points.length > 0 && <ul>{e.points.map(t => <li key={t}>{t}</li>)}</ul>}
            </div>
          ))}
        </li>
      ))}
    </ol>
  </>;
}
