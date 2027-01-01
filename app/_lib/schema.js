// Describes every editable field. The admin form is drawn from this, and saves are checked against it.
const skills = { key: 'skills', label: 'Skills used', type: 'pick', from: 'skills' };
const reading = { key: 'reading', label: 'Related articles', type: 'pick', from: 'articles' };
const steps = label => [{ key: 'label', label, type: 'text', required: true }, { key: 'text', label: 'Text', type: 'long', required: true }];
const entry = (role, at) => [
  { key: 'role', label: role, type: 'text', required: true },
  { key: 'at', label: at, type: 'text' },
  { key: 'when', label: 'Dates as shown, for example “March 2025 to present”', type: 'text', required: true },
  { key: 'start', label: 'Start month (sets the order and the route on the map)', type: 'month', required: true },
  { key: 'place', label: 'Place, for example “Leipzig, Germany”', type: 'place', required: true },
  { key: 'points', label: 'What you did, one point per line', type: 'lines' },
  skills,
];

export const sections = [
  { key: 'articles', title: 'Articles', one: 'article', hint: 'Newest first on the site. Counts update by themselves.', unique: 'url', name: 'title', fields: [
    { key: 'title', label: 'Title', type: 'text', required: true },
    { key: 'url', label: 'Link to the article', type: 'url', required: true },
    { key: 'date', label: 'Date published', type: 'date', required: true },
    { key: 'topic', label: 'Topic', type: 'text', required: true, suggest: 'articles.topic' },
    { key: 'note', label: 'Short description', type: 'long', required: true },
  ] },
  { key: 'achievements', title: 'Achievements', one: 'achievement', hint: 'Shown on the Experience page. They complete the sentence “So far I’ve …”.', name: 'highlight', fields: [
    { key: 'before', label: 'Starts with, for example “published” or “won”', type: 'text', required: true },
    { key: 'highlight', label: 'Highlighted words. {articles} becomes the number of articles', type: 'text', required: true },
    { key: 'after', label: 'Ends with', type: 'text' },
    { key: 'url', label: 'Link: a page like /projects, or a full address', type: 'url' },
    { key: 'home', label: 'Also show in the sentence on the home page', type: 'bool' },
  ] },
  { key: 'projects', title: 'Projects', one: 'project', unique: 'slug', name: 'title', fields: [
    { key: 'title', label: 'Title', type: 'text', required: true },
    { key: 'slug', label: 'Page address (made from the title if empty)', type: 'slug' },
    { key: 'short', label: 'One-sentence summary', type: 'long', required: true },
    { key: 'intro', label: 'Introduction', type: 'long', required: true },
    { key: 'beast', label: 'Creature name', type: 'text' },
    { key: 'alt', label: 'What the creature looks like. Used to draw it, and read aloud to blind visitors', type: 'text' },
    { key: 'habit', label: 'Its habit, one short line', type: 'text' },
    { key: 'image', label: 'Creature picture (drawn when you save, if empty)', type: 'image' },
    { key: 'links', label: 'Links to code or demo', type: 'list', one: 'link', name: 'label', fields: [{ key: 'label', label: 'Button text', type: 'text', required: true }, { key: 'url', label: 'Link', type: 'url', required: true }] },
    { key: 'facts', label: 'Facts, for example “Made with”', type: 'list', one: 'fact', name: 'label', unique: 'label', fields: steps('Name') },
    { key: 'steps', label: 'How it works, step by step', type: 'list', one: 'step', name: 'label', unique: 'label', fields: steps('Step') },
    { key: 'note', label: 'Extra note', type: 'long' },
    skills, reading,
  ] },
  { key: 'experience', title: 'Experience', one: 'job', min: 1, name: 'role', fields: entry('Job title', 'Company') },
  { key: 'education', title: 'Education', one: 'course', name: 'role', fields: entry('Degree or course', 'School or university') },
  { key: 'skills', title: 'Skills', one: 'group', min: 1, name: 'title', unique: 'title', fields: [
    { key: 'title', label: 'Group name', type: 'text', required: true },
    { key: 'note', label: 'Line under the name', type: 'text' },
    { key: 'size', label: 'Width', type: 'select', options: ['Third', 'Half', 'Full width'] },
    { key: 'skills', label: 'Skills', type: 'list', one: 'skill', min: 1, name: 'name', unique: 'name', fields: [
      { key: 'name', label: 'Name', type: 'text', required: true },
      { key: 'paid', label: 'Used in paid work (gold)', type: 'bool' },
      reading,
    ] },
  ] },
  { key: 'links', title: 'Websites & social', one: 'link', hint: 'Shown on the Contact page, in this order.', unique: 'url', name: 'label', fields: [
    { key: 'label', label: 'Name, for example GitHub, Instagram or YouTube', type: 'text', required: true },
    { key: 'url', label: 'Link', type: 'url', required: true },
    { key: 'kind', label: 'Type', type: 'select', options: ['Website', 'Social media'] },
  ] },
  { key: 'languages', title: 'Languages', one: 'language', unique: 'name', name: 'name', fields: [
    { key: 'name', label: 'Language', type: 'text', required: true },
    { key: 'level', label: 'Level', type: 'text', required: true },
  ] },
  { key: 'profile', title: 'Profile, contact & CV', fields: [
    { key: 'name', label: 'Name', type: 'text', required: true },
    { key: 'role', label: 'Headline', type: 'text', required: true },
    { key: 'intro', label: 'Introduction on the home page', type: 'long', required: true },
    { key: 'summary', label: 'Description for Google and link previews', type: 'long', required: true },
    { key: 'email', label: 'Email', type: 'email', required: true },
    { key: 'location', label: 'Location', type: 'text', required: true },
    { key: 'looking', label: 'What you want to hear about', type: 'long' },
    { key: 'blog', label: 'Blog address', type: 'url', required: true },
    { key: 'cvEn', label: 'CV in English (PDF)', type: 'file', required: true },
    { key: 'cvDe', label: 'CV in German (PDF)', type: 'file', required: true },
  ] },
  { key: 'answers', title: 'Search answers', one: 'answer', hint: 'Extra notes for “Ask the journal”. Everything else on the site is searched already.', name: 'title', fields: [
    { key: 'title', label: 'Title', type: 'text', required: true },
    { key: 'text', label: 'Answer', type: 'long', required: true },
    { key: 'url', label: 'Link', type: 'url', required: true },
  ] },
];

export const blank = fields => Object.fromEntries(fields.map(f => [f.key,
  f.type === 'bool' ? false : ['list', 'lines', 'pick'].includes(f.type) ? [] : f.type === 'select' ? f.options[0] : f.type === 'place' ? { name: '', lat: null, lng: null } : '']));
export const slugify = s => s.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);

const isLink = s => { if (/^\/(?![/\\])[^\s\\]*$/.test(s)) return true; try { return /^https?:$/.test(new URL(s).protocol); } catch { return false; } };
const RULES = {
  url: [isLink, 'needs a full address starting with https://, or a page like /projects'],
  email: [s => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s), 'is not an email address'],
  date: [s => /^\d{4}-\d\d-\d\d$/.test(s) && !isNaN(new Date(s)), 'is not a date'],
  month: [s => /^\d{4}-(0[1-9]|1[0-2])$/.test(s), 'is not a month'],
  slug: [s => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(s), 'may only have small letters, numbers and dashes'],
  image: [s => /^\/(creatures|uploads)\/[\w.-]+\.(svg|png|jpg|webp)$/.test(s), 'is not a picture from this site'],
  file: [s => /^\/(cv|uploads)\/[\w.-]+\.pdf$/.test(s), 'is not a PDF from this site'],
};

// Returns only known fields in the right shape, and adds a plain sentence to `errors` for each problem.
function tidy(fields, raw, where, errors) {
  const out = {}, text = v => typeof v === 'string' ? v.trim().slice(0, 6000) : '';
  for (const f of fields) {
    const v = raw?.[f.key], name = `${where}, “${f.label.split(/[,(.]/)[0].trim()}”`;
    if (f.type === 'bool') out[f.key] = v === true;
    else if (f.type === 'select') out[f.key] = f.options.includes(v) ? v : f.options[0];
    else if (f.type === 'lines' || f.type === 'pick') out[f.key] = [...new Set((Array.isArray(v) ? v : []).map(text).filter(Boolean))];
    else if (f.type === 'list') out[f.key] = tidyList(f, v, name, errors);
    else if (f.type === 'place') {
      const p = { name: text(v?.name), lat: v?.lat, lng: v?.lng };
      if (!p.name || typeof p.lat !== 'number' || typeof p.lng !== 'number' || Math.abs(p.lat) > 80 || Math.abs(p.lng) > 180) errors.push(`${name}: type a place and press “Find on map”.`);
      out[f.key] = p;
    } else {
      const s = out[f.key] = f.type === 'slug' ? text(v) || slugify(out.title || '') : text(v);
      if (!s && (f.required || f.type === 'slug')) errors.push(`${name} is empty.`);
      else if (s && RULES[f.type] && !RULES[f.type][0](s)) errors.push(`${name} ${RULES[f.type][1]}.`);
    }
  }
  return out;
}
function tidyList(f, raw, where, errors) {
  const rows = (Array.isArray(raw) ? raw : []).map((r, i) => tidy(f.fields, r, `${where}: ${r?.[f.name] || `${f.one} ${i + 1}`}`, errors));
  if (rows.length < (f.min || 0)) errors.push(`${where} needs at least one ${f.one}.`);
  if (f.unique) rows.forEach((r, i) => { if (r[f.unique] && rows.findIndex(x => x[f.unique] === r[f.unique]) < i) errors.push(`${where}: “${r[f.unique]}” is there twice.`); });
  return rows;
}
export function check(raw) {
  const errors = [], content = {};
  for (const s of sections) content[s.key] = s.one ? tidyList(s, raw?.[s.key], s.title, errors) : tidy(s.fields, raw?.[s.key], s.title, errors);
  return { content, errors };
}
