// The notes "Ask the journal" searches, written from the same content as the pages so they stay up to date.
import data from '@/content/portfolio.json';
import { achievements, and, articles, entries, languages, links, profile, projects } from './site';
import { groups } from './skills';

const at = e => [e.role, e.at && `at ${e.at}`, `in ${e.place.name}`].filter(Boolean).join(' ');
export const notes = [
  ...data.answers.map(a => ({ ...a, label: 'See more', boost: 1.6 })),
  ...projects.flatMap(p => {
    const more = { url: `/projects/${p.slug}`, label: 'See the project', boost: 1.3 };
    return [{ title: p.title, text: p.short, more: `${p.intro} ${p.skills.join(' ')}`, ...more }, ...p.facts.map(f => ({ title: `${p.title}: ${f.label.toLowerCase()}`, text: f.text, ...more }))];
  }),
  ...entries.map(e => ({ title: e.at || e.role, text: [`${at(e)}, ${e.when}.`, ...e.points].join(' '), more: e.skills.join(' '), url: '/experience', label: 'See my experience', boost: 1.6 })),
  ...achievements.map(a => ({ title: a.highlight, text: `${a.before} ${a.highlight} ${a.after}.`.replace(/^./, c => c.toUpperCase()), url: a.url || '/experience', label: 'See more', boost: 1 })),
  ...groups.map(g => ({ title: `${g.title} skills`, text: `${and(g.skills.map(s => s.name))}.`, url: '/skills', label: 'See my skills', boost: 1.2 })),
  { title: 'Languages spoken', text: `${and(languages.map(l => `${l.name} ${l.level}`))}.`, url: '/contact', label: 'Get in touch', boost: 1.5 },
  { title: 'Contact', text: `Email ${profile.email}. Based in ${profile.location}. Also on ${and(links.map(l => l.label))}.`, more: 'hire job talk', url: '/contact', label: 'Get in touch', boost: 1.5 },
  ...articles.map(a => ({ title: a.title, text: a.note, url: a.url, label: 'Read the article', boost: 1 })),
];
