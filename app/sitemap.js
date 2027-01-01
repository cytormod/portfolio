import { nav, projects, url } from './_lib/site';

export default function sitemap() {
  return ['', ...nav.map(([href]) => href), ...projects.map(p => `/projects/${p.slug}`)].map(path => ({ url: url + path }));
}
