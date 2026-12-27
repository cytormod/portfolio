import { nav, site } from './_lib/site';
import { projects } from './_lib/projects';

export default function sitemap() {
  return ['', ...nav.map(([href]) => href), ...projects.map(p => `/projects/${p.slug}`)].map(path => ({ url: site.url + path }));
}
