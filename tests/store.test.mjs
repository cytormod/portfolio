import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createHash } from 'node:crypto';

process.env.GITHUB_TOKEN = 'test';
const { load, save } = await import('../app/_lib/store.js');

// A tiny stand-in for the GitHub API.
let calls, text, refuse;
const reset = () => { calls = []; text = '{"a":1}\n'; refuse = null; };
globalThis.fetch = async (url, { method, body }) => {
  const path = url.split('cytormod/portfolio/')[1];
  calls.push([method, path, body && JSON.parse(body)]);
  if (refuse && `${method} ${path}`.startsWith(refuse[0])) return new Response('no', { status: refuse[1] });
  return Response.json(path.startsWith('contents/') ? { content: Buffer.from(text).toString('base64') }
    : path.startsWith('git/ref/') ? { object: { sha: 'HEAD1' } }
    : path.startsWith('git/commits/') ? { tree: { sha: 'TREE1' } } : { sha: 'NEW' });
};
const wrote = () => calls.filter(c => c[0] !== 'GET');

test('a save is one commit on top of main, with its files', async () => {
  reset();
  const { version } = await load();
  assert.equal(version, createHash('sha1').update(`blob 8\0${text}`).digest('hex'));
  await save({ a: 2 }, [{ path: '/uploads/x.pdf', sha: 'B1' }], version);
  const [tree, commit, ref] = wrote();
  assert.equal(tree[2].base_tree, 'TREE1');
  assert.deepEqual(tree[2].tree.map(t => t.path), ['content/portfolio.json', 'public/uploads/x.pdf']);
  assert.deepEqual(commit[2].parents, ['HEAD1']);
  assert.deepEqual([ref[0], ref[1], ref[2].force], ['PATCH', 'git/refs/heads/main', undefined]);
});
test('a newer version is never overwritten', async () => {
  reset();
  const { version } = await load();
  text = '{"a":9}\n';
  await assert.rejects(save({ a: 2 }, [], version), /changed somewhere else/);
  assert.equal(wrote().length, 0);
});
test('a refused token or a moved branch is reported, not swallowed', async () => {
  reset();
  const { version } = await load();
  refuse = ['POST git/trees', 403];
  await assert.rejects(save({ a: 2 }, [], version), /refused the token/);
  refuse = ['PATCH', 422];
  await assert.rejects(save({ a: 2 }, [], version), /error 422/);
});
