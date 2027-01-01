import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';

const COOKIE = 'admin', DAYS = 7;
const hash = s => createHash('sha256').update(s).digest();
const key = () => hash(`${process.env.ADMIN_USERNAME}\0${process.env.ADMIN_PASSWORD}`);
const sign = until => createHmac('sha256', key()).update(until).digest('hex');

// What still has to be set up before anyone can sign in. Missing or weak settings keep the page closed.
export function missing() {
  const { ADMIN_USERNAME, ADMIN_PASSWORD = '', GITHUB_TOKEN, VERCEL } = process.env;
  return [!ADMIN_USERNAME && 'ADMIN_USERNAME', ADMIN_PASSWORD.length < 12 && 'ADMIN_PASSWORD', VERCEL && !GITHUB_TOKEN && 'GITHUB_TOKEN'].filter(Boolean);
}

export async function signedIn() {
  if (missing().length) return false;
  const [until = '', mark = ''] = ((await cookies()).get(COOKIE)?.value || '').split('.');
  return Number(until) > Date.now() && timingSafeEqual(hash(mark), hash(sign(until)));
}

// shortcut: a one-second wait per wrong try instead of a lockout, add a Vercel Firewall rate limit if the logs show guessing.
export async function signIn(name, password) {
  if (missing().length || !timingSafeEqual(hash(`${name}\0${password}`), key())) {
    await new Promise(r => setTimeout(r, 1000));
    return false;
  }
  const until = String(Date.now() + DAYS * 864e5);
  (await cookies()).set(COOKIE, `${until}.${sign(until)}`, { httpOnly: true, secure: !!process.env.VERCEL, sameSite: 'strict', path: '/admin', maxAge: DAYS * 86400 });
  return true;
}
export const signOut = async () => (await cookies()).delete({ name: COOKIE, path: '/admin' });
