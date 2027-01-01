// Everything shown on the site comes from content/portfolio.json, which the admin page edits.
import data from '@/content/portfolio.json';

export const url = 'https://sahil-gopani.vercel.app';
export const nav = [
  ['/projects', 'Projects'],
  ['/skills', 'Skills'],
  ['/experience', 'Experience'],
  ['/journal', 'Journal'],
  ['/contact', 'Contact'],
];

export const { profile, links, projects, languages } = data;
export const articles = [...data.articles].sort((a, b) => b.date.localeCompare(a.date));
export const byUrl = u => articles.find(a => a.url === u);
export const achievements = data.achievements.map(a => ({ ...a, highlight: a.highlight.replace('{articles}', articles.length) }));

export const countries = list => [...new Set(list.map(p => p.name.split(',').pop().trim()))];
export const and = list => list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} and ${list.at(-1)}`;
const COUNT = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
export const count = n => COUNT[n] ?? n;

// Jobs and studies grouped by place, the most recent place first.
export const entries = [...data.experience, ...data.education];
export const places = Object.values(Object.groupBy(entries, e => e.place.name)).map(list => ({
  ...list[0].place, entries: list,
  first: list.map(e => e.start).sort()[0], last: list.map(e => e.start).sort().at(-1),
})).sort((a, b) => b.last.localeCompare(a.last));
