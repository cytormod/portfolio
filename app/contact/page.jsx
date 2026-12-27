import Hero from '../_components/Hero';
import CopyEmail from '../_components/CopyEmail';
import { site } from '../_lib/site';
import art from '@/art/contact.webp';

export const metadata = { title: 'Contact', description: 'Email Sahil Gopani about AI engineering and software development roles, or download a CV in English or German.', alternates: { canonical: '/contact' } };
const LIGHT = [80, 45];

export default function Page() {
  return (
    <Hero art={art} light={LIGHT} position="88% 45%" title="Send me an owl">
      <p className="lead">Or an email, which is faster. I’d like to hear about AI engineering and software development roles.</p>
      <a className="mail" href={`mailto:${site.email}`}>{site.email}</a>
      <div className="acts"><a className="btn" href={`mailto:${site.email}`}>Write an email</a><CopyEmail email={site.email} /></div>
      <div className="links"><a href={site.linkedin}>LinkedIn</a><a href={site.github}>GitHub</a><a href={site.substack}>Substack</a><a href={site.huggingface}>Hugging Face</a></div>
      <div id="cv" className="cvs">
        <h2>My CV</h2>
        <p><a href={site.cvEn}>English (PDF)</a><a href={site.cvDe} hrefLang="de" lang="de">Deutsch (PDF)</a></p>
      </div>
      <p className="how">I speak English (C2), Russian (C1) and German (A1, working towards B1). Based in Cottbus, Germany.</p>
    </Hero>
  );
}
