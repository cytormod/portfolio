// Saving is a commit to the site's own repository. Vercel then rebuilds the site, and every version is kept.
// Without a token (on your own computer) it writes to the files directly.
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const REPO = 'cytormod/portfolio', FILE = 'content/portfolio.json';
const local = () => !process.env.GITHUB_TOKEN && !process.env.VERCEL;
const here = path => join(/* turbopackIgnore: true */ process.cwd(), path);
const version = text => createHash('sha1').update(`blob ${Buffer.byteLength(text)}\0${text}`).digest('hex'); // same as git's own

async function github(path, body, method = body ? 'POST' : 'GET') {
  const r = await fetch(`https://api.github.com/repos/${REPO}/${path}`, {
    method, cache: 'no-store', signal: AbortSignal.timeout(20000), body: body && JSON.stringify(body),
    headers: { Authorization: `Bearer ${process.env.GITHUB_TOKEN}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' },
  });
  if (r.ok) return r.json();
  console.error('GitHub', r.status, method, path, (await r.text()).slice(0, 300));
  throw new Error([401, 403, 404].includes(r.status) ? 'GitHub refused the token. It may have expired, or it lacks “Contents: read and write” for this repository.' : `GitHub answered with error ${r.status}. Nothing was saved, so please try again.`);
}
const read = async ref => Buffer.from((await github(`contents/${FILE}?ref=${ref}`)).content, 'base64').toString();

export async function load() {
  const text = local() ? await readFile(here(FILE), 'utf8') : await read('main');
  return { content: JSON.parse(text), version: version(text) };
}

// Keeps a picture or PDF ready. It becomes part of the site with the next save.
export async function keep(bytes, ext) {
  const path = `/uploads/${createHash('sha256').update(bytes).digest('hex').slice(0, 16)}.${ext}`;
  if (local()) {
    await mkdir(here('public/uploads'), { recursive: true });
    await writeFile(here(`public${path}`), bytes);
    return { path, sha: '' };
  }
  return { path, sha: (await github('git/blobs', { content: bytes.toString('base64'), encoding: 'base64' })).sha };
}

export async function save(content, files, from) {
  const text = `${JSON.stringify(content, null, 2)}\n`, changed = 'The content was changed somewhere else since you opened this page. Copy what you typed, reload, and add it again.';
  if (local()) {
    if (version(await readFile(here(FILE), 'utf8')) !== from) throw new Error(changed);
    await writeFile(here(FILE), text);
    return version(text);
  }
  const head = (await github('git/ref/heads/main')).object.sha;
  if (version(await read(head)) !== from) throw new Error(changed);
  const base = (await github(`git/commits/${head}`)).tree.sha;
  const blob = { mode: '100644', type: 'blob' };
  const tree = await github('git/trees', { base_tree: base, tree: [{ path: FILE, content: text, ...blob }, ...files.map(f => ({ path: `public${f.path}`, sha: f.sha, ...blob }))] });
  const commit = await github('git/commits', { message: 'Update content from the admin page', tree: tree.sha, parents: [head] });
  await github('git/refs/heads/main', { sha: commit.sha }, 'PATCH'); // refused by GitHub if main moved meanwhile
  return version(text);
}
