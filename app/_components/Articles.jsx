'use client';
import { useState } from 'react';
import { shortDate } from '@/app/_lib/dates';

export function ArticleRows({ rows }) {
  return (
    <ul className="articles">
      {rows.map(a => (
        <li key={a.url}>
          <a href={a.url}><b>{a.title}</b><span>{a.note}</span></a>
          <time dateTime={a.date}>{shortDate(a.date)}</time>
        </li>
      ))}
    </ul>
  );
}

export default function Articles({ articles }) {
  const topics = ['All', ...new Set(articles.map(a => a.topic))];
  const [topic, setTopic] = useState('All');
  return <>
    <div className="pills" role="group" aria-label="Filter by topic">
      {topics.map(t => <button key={t} type="button" aria-pressed={t === topic} onClick={() => setTopic(t)}>{t}</button>)}
    </div>
    <ArticleRows rows={topic === 'All' ? articles : articles.filter(a => a.topic === topic)} />
  </>;
}
