import Hero from '../_components/Hero';
import CopyEmail from '../_components/CopyEmail';
import { and, languages, links, profile } from '../_lib/site';
import art from '@/art/contact.webp';

export const metadata = { title: 'Contact', description: `Email ${profile.name}, ${profile.role}, or download a CV in English or German.`, alternates: { canonical: '/contact' } };
const LIGHT = [80, 45];

export default function Page() {
  return (
    <Hero art={art} light={LIGHT} position="88% 45%" title="Send me an owl">
      <p className="lead">Or an email, which is faster. {profile.looking}</p>
      <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
      <div className="acts"><a className="btn" href={`mailto:${profile.email}`}>Write an email</a><CopyEmail email={profile.email} /></div>
      <div className="links">{links.map(l => <a key={l.url} href={l.url}>{l.label}</a>)}</div>
      <div id="cv" className="cvs">
        <h2>My CV</h2>
        <p><a href={profile.cvEn}>English (PDF)</a><a href={profile.cvDe} hrefLang="de" lang="de">Deutsch (PDF)</a></p>
      </div>
      <p className="how">I speak {and(languages.map(l => `${l.name} (${l.level})`))}. Based in {profile.location}.</p>
    </Hero>
  );
}
