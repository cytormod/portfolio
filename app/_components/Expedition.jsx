'use client';
import { useRef, useState } from 'react';

export default function Expedition({ places, map }) {
  const [on, setOn] = useState(null);
  const stops = useRef({});
  const go = id => { setOn(id); stops.current[id]?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
  const [w, h] = map.size;

  return <>
    <svg className="map" viewBox={`0 0 ${w} ${h}`} role="group" aria-label={`Map of ${places.length} places I have lived and worked`}>
      <path className="land" d={map.land} /><path className="lake" d={map.lakes} /><path className="border" d={map.borders} />
      <path className="grid" d={map.grid} />
      <g className="deg">{map.degrees.map(([x, y, t]) => <text key={t} x={x} y={y}>{t}</text>)}</g>
      <g className="country" aria-hidden="true">{map.lands.map(([x, y, t]) => <text key={t} x={x} y={y}>{t}</text>)}</g>
      <g transform={`translate(${w - 68} 68) scale(.72)`}><circle r="54" fill="none" stroke="#54431f" strokeWidth="3" /><path d="M0-68 12-12 68 0 12 12 0 68-12 12-68 0-12-12Z" fill="#54431f" /><path d="M0-68 12-12 0 0ZM68 0 12 12 0 0ZM0 68-12 12 0 0ZM-68 0-12-12 0 0Z" fill="#dcae55" /></g>
      <path className="route" d={map.route} />
      {places.map(({ name }, i) => (
        <g key={name} className={on === name ? 'pin on' : 'pin'} tabIndex={0} role="button" aria-label={`Show ${name}`}
          onClick={() => go(name)}
          onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(name); } }}>
          <circle cx={map.pins[i][0]} cy={map.pins[i][1]} r="9" />
          <text className="place" x={map.names[i][0]} y={map.names[i][1]} textAnchor={map.names[i][2]}>{name.split(',')[0]}</text>
        </g>
      ))}
    </svg>
    <ol className="stops">
      {places.map(p => (
        <li key={p.name} ref={el => { stops.current[p.name] = el; }} className={on === p.name ? 'on' : undefined} onPointerEnter={() => setOn(p.name)}>
          <h2>{p.name}</h2>
          {p.entries.map(e => (
            <div key={e.role + e.at}>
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
