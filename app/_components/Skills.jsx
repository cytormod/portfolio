'use client';
import Link from 'next/link';
import { useState } from 'react';

export default function Skills({ groups, evidence }) {
  const [pick, setPick] = useState(groups[0].skills[0].name);
  const e = evidence[pick];
  const none = !e.jobs.length && !e.projects.length && !e.articles.length;
  return (
    <div className="kit">
      <div className="case"><div className="pockets">
        {groups.map(g => (
          <section key={g.title} className={`pocket${g.size === 'Half' ? ' w' : ''}${g.size === 'Full width' ? ' full' : ''}`}>
            <h2>{g.title}</h2>
            <p>{g.note}</p>
            <ul>{g.skills.map(({ name, paid }) => (
              <li key={name}><button type="button" className={paid ? 'job' : undefined} aria-pressed={pick === name} onClick={() => setPick(name)}>{name}</button></li>
            ))}</ul>
          </section>
        ))}
      </div></div>
      <aside className="proof" aria-live="polite">
        <h2>{pick}</h2>
        {e.jobs.length > 0 && <><h3>At work</h3><ul>{e.jobs.map(j => <li key={j}><Link href="/experience">{j}</Link></li>)}</ul></>}
        {e.paid && !e.jobs.length && <p>Used in paid development work.</p>}
        {e.projects.length > 0 && <><h3>In projects</h3><ul>{e.projects.map(p => <li key={p.slug}><Link href={`/projects/${p.slug}`}>{p.title}</Link></li>)}</ul></>}
        {e.articles.length > 0 && <><h3>Written up</h3><ul>{e.articles.map(a => <li key={a.url}><a href={a.url}>{a.title}</a></li>)}</ul></>}
        {none && !e.paid && <p>From my studies and practice. There’s no public project for this one yet.</p>}
      </aside>
    </div>
  );
}
