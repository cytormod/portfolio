'use server';
import { redirect } from 'next/navigation';
import { signedIn, signIn, signOut } from '@/app/_lib/auth';
import { check } from '@/app/_lib/schema';
import { keep, save } from '@/app/_lib/store';

const only = async () => { if (!await signedIn()) throw new Error('You are signed out. Open this page in a new tab, sign in, then save again here.'); };
// Next.js hides thrown messages in production, so problems are returned instead.
const answer = async work => { try { await only(); return await work(); } catch (e) { return { error: e.message }; } };

// The first bytes say what a file really is, whatever its name claims.
function kind(b) {
  if (b.subarray(0, 5).toString('latin1') === '%PDF-') return 'pdf';
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'jpg';
  if (b.subarray(1, 4).toString('latin1') === 'PNG') return 'png';
  if (b.subarray(0, 4).toString('latin1') === 'RIFF' && b.subarray(8, 12).toString('latin1') === 'WEBP') return 'webp';
}

export async function login(_, form) {
  if (!await signIn(String(form.get('username')), String(form.get('password')))) return 'That username and password don’t match.';
  redirect('/admin');
}
export async function logout() { await signOut(); redirect('/admin'); }

export async function saveAll(raw, files, from) {
  return answer(async () => {
    const { content, errors } = check(raw);
    if (errors.length) return { errors };
    const text = JSON.stringify(content);
    const used = (Array.isArray(files) ? files : []).filter(f => /^\/uploads\/[0-9a-f]{16}\.(pdf|jpg|png|webp)$/.test(f?.path) && /^[0-9a-f]{40}$/.test(f.sha) && text.includes(f.path));
    return { content, version: await save(content, used, String(from)) };
  });
}

export async function upload(form) {
  return answer(async () => {
    const file = form.get('file'), bytes = Buffer.from(await file.arrayBuffer()), ext = kind(bytes);
    if (!ext || (ext === 'pdf') !== (form.get('want') === 'pdf')) return { error: form.get('want') === 'pdf' ? 'That is not a PDF.' : 'That is not a JPG, PNG or WebP picture.' };
    return keep(bytes, ext);
  });
}

export async function drawBeast({ title, beast, alt }) {
  return answer(async () => {
    const who = alt || `a creature that embodies “${title}”`;
    const prompt = `Full body of an original imaginary magical creature${beast ? ` called ${beast}` : ''}: ${who}. Victorian naturalist field guide plate, detailed ink and warm watercolour, one animal centred on plain parchment, no text, no people`.slice(0, 700);
    const r = await fetch(`https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=1000&height=800&safe=true&seed=${Math.floor(Math.random() * 1e6)}`, { signal: AbortSignal.timeout(50000), cache: 'no-store' }).catch(() => null);
    const bytes = r?.ok ? Buffer.from(await r.arrayBuffer()) : Buffer.alloc(0), ext = kind(bytes);
    if (!ext || ext === 'pdf' || bytes.length > 3e6) return { error: 'The picture service didn’t answer. Try again in a minute, or upload a picture.' };
    return { ...await keep(bytes, ext), preview: `data:image/${ext === 'jpg' ? 'jpeg' : ext};base64,${bytes.toString('base64')}` };
  });
}

export async function findPlace(name) {
  return answer(async () => {
    const r = await fetch(`https://nominatim.openstreetmap.org/search?${new URLSearchParams({ q: String(name).slice(0, 200), format: 'jsonv2', limit: '1' })}`, { headers: { 'User-Agent': 'portfolio-admin/1.0' }, signal: AbortSignal.timeout(10000) }).catch(() => null);
    if (!r?.ok) return { error: 'The map service didn’t answer. Try again in a minute.' };
    const [hit] = await r.json();
    return hit ? { lat: Math.round(hit.lat * 1e4) / 1e4, lng: Math.round(hit.lon * 1e4) / 1e4, found: hit.display_name } : { error: `No place called “${name}” was found.` };
  });
}
