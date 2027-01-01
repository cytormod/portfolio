// Run with: node --test
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { check, slugify } from '../app/_lib/schema.js';

const real = () => JSON.parse(readFileSync(new URL('../content/portfolio.json', import.meta.url), 'utf8'));
test('the real content passes and is returned unchanged', () => {
  const { content, errors } = check(real());
  assert.deepEqual(errors, []);
  assert.deepEqual(content, Object.fromEntries(Object.keys(content).map(k => [k, real()[k]])));
  assert.deepEqual(Object.keys(content).sort(), Object.keys(real()).sort());
});
test('bad input is refused', () => {
  const bad = (edit, words) => { const d = real(); edit(d); assert.match(check(d).errors.join(' '), words); };
  bad(d => { d.links[0].url = 'javascript:alert(1)'; }, /full address/);
  bad(d => { d.links[0].url = '//evil.example'; }, /full address/);
  bad(d => { d.projects[0].image = '/uploads/../x.svg'; }, /picture/);
  bad(d => { d.projects[1].slug = d.projects[0].slug; }, /twice/);
  bad(d => { d.experience[0].place.lat = null; }, /Find on map/);
  bad(d => { d.skills = []; }, /at least one/);
  bad(d => { d.articles[0].title = ' '; }, /empty/);
  bad(() => {}, /^$/);
  assert.ok(check(null).errors.length);
});
test('a project address is made from its title, and unknown fields are dropped', () => {
  const d = real(); d.projects[0].slug = ''; d.projects[0].title = 'Über RAG & Co!'; d.extra = 1; d.links[0].onclick = 'x';
  const { content } = check(d);
  assert.equal(content.projects[0].slug, slugify('Über RAG & Co!'));
  assert.ok(!('extra' in content) && !('onclick' in content.links[0]));
});
