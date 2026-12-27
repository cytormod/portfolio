import localFont from 'next/font/local';
import Nav from './_components/Nav';
import Magic from './_components/Magic';
import Spells from './_components/Spells';
import { site } from './_lib/site';
import { readLight } from './_lib/light';
import './globals.css';

const display = localFont({ src: './fonts/display.woff2', variable: '--display', display: 'swap' });
const hand = localFont({ src: './fonts/serif-italic.woff2', style: 'italic', variable: '--hand', display: 'swap' });
const sans = localFont({ src: [{ path: './fonts/sans.woff2', weight: '400' }, { path: './fonts/sans-bold.woff2', weight: '700' }], variable: '--sans', display: 'swap' });

const description = 'Sahil Gopani is an AI engineer and software developer in Cottbus, Germany. RAG pipelines with LangChain, LLM applications, dataset curation, and more than three years of PHP, Python and JavaScript.';

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Sahil Gopani, AI engineer and software developer', template: '%s | Sahil Gopani' },
  description,
  openGraph: { type: 'website', siteName: site.name, locale: 'en_GB', images: [{ url: '/share.jpg', width: 1200, height: 630, alt: 'A white owl-faced stag with one great wing, standing in a moonlit forest' }] },
  twitter: { card: 'summary_large_image' },
};
export const viewport = { themeColor: '#071513' };

const person = {
  '@context': 'https://schema.org', '@type': 'Person', name: site.name, url: site.url, jobTitle: 'AI Engineer and Software Developer', email: `mailto:${site.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Cottbus', addressCountry: 'DE' },
  knowsAbout: ['Retrieval-Augmented Generation', 'LangChain', 'Large language models', 'Python', 'PHP', 'JavaScript'],
  sameAs: [site.linkedin, site.github, site.substack, site.huggingface],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-mode="nox" data-scroll-behavior="smooth" className={`${display.variable} ${hand.variable} ${sans.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: readLight }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        <a className="skip" href="#main">Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <footer><div className="in">
          <p>© 2026 Sahil Gopani. Built with Next.js and React. The creatures are original designs. This is a fan-style theme, not affiliated with Warner Bros. or J.K. Rowling.</p>
          <Spells />
        </div></footer>
        <Magic />
      </body>
    </html>
  );
}
