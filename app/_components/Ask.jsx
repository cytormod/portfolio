'use client';
import Link from 'next/link';
import { useState } from 'react';
import { notes, search } from '@/app/_lib/search';

const TRIES = ['What did you do at nextbike?', 'Have you trained a model?', 'Security experience', 'Which languages do you speak?'];
const Go = ({ href, children }) => href.startsWith('/') ? <Link href={href}>{children}</Link> : <a href={href}>{children}</a>;

export default function Ask() {
  const [text, setText] = useState('How do you evaluate RAG?');
  const [found, setFound] = useState(() => search('How do you evaluate RAG?'));
  const ask = q => { setText(q); if (q.trim()) setFound(search(q)); };
  return <>
    <form onSubmit={e => { e.preventDefault(); ask(text); }}>
      <input type="search" aria-label="Your question" value={text} onChange={e => setText(e.target.value)} autoComplete="off" />
      <button className="btn">Search</button>
    </form>
    <div className="pills">{TRIES.map(t => <button key={t} type="button" onClick={() => ask(t)}>{t}</button>)}</div>
    <ol className="answers" aria-live="polite">
      {found.map((n, i) => (
        <li key={n.title} className={i ? undefined : 'best'}>
          <h3>{n.title}</h3>
          <p>{n.text}</p>
          <p className="meta"><Go href={n.url}>{n.label}</Go><span>Matched: {n.hit.join(', ')}, score {n.score.toFixed(1)}</span></p>
        </li>
      ))}
      {!found.length && (
        <li className="best">
          <h3>Nothing in the journal matches that</h3>
          <p>This search only knows what is on this site and in the articles. Try “RAG”, “nextbike” or “security”, or <Link href="/contact">ask me directly</Link>.</p>
        </li>
      )}
    </ol>
    <p className="how">How it works: this is the retrieval half of RAG. BM25 ranks {notes.length} notes in your browser and quotes them as written. No language model is involved, so nothing is made up and your question never leaves this page.</p>
  </>;
}
