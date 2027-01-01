import data from '@/content/portfolio.json';
import { byUrl, entries, projects } from './site';

export const groups = data.skills;
export const evidence = Object.fromEntries(groups.flatMap(g => g.skills).map(({ name, paid, reading }) => [name, {
  paid,
  jobs: entries.filter(j => j.skills.includes(name)).map(j => j.at || j.role),
  projects: projects.filter(p => p.skills.includes(name)).map(p => ({ slug: p.slug, title: p.title })),
  articles: reading.map(byUrl).filter(Boolean).map(a => ({ title: a.title, url: a.url })),
}]));
