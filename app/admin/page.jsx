import { missing, signedIn } from '../_lib/auth';
import { load } from '../_lib/store';
import Editor from './Editor';
import Login from './Login';
import './admin.css';

export const metadata = { title: 'Admin', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const HELP = {
  ADMIN_USERNAME: 'the username you want to sign in with',
  ADMIN_PASSWORD: 'a password of at least 12 characters',
  GITHUB_TOKEN: 'a GitHub token that may write to the portfolio repository',
};

export default async function Admin() {
  const gaps = missing();
  let body;
  if (gaps.length) body = <>
    <p className="lead">The admin page stays closed until these settings exist in Vercel, under Settings, Environment Variables:</p>
    <ul className="gaps">{gaps.map(g => <li key={g}><code>{g}</code>: {HELP[g]}</li>)}</ul>
    <p>Redeploy the site after adding them.</p>
  </>;
  else if (!await signedIn()) body = <Login />;
  else {
    const start = await load().catch(e => ({ error: e.message }));
    body = start.error ? <p className="lead" role="alert">{start.error}</p> : <Editor start={start} />;
  }
  return <section className="band adm"><div className="in"><h1>Admin</h1>{body}</div></section>;
}
