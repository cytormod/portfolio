import localFont from 'next/font/local';
import Nav from './_components/Nav';
import Magic from './_components/Magic';
import Spells from './_components/Spells';
import { articles, links, nav, profile, url } from './_lib/site';
import { groups } from './_lib/skills';
import { readLight } from './_lib/light';
import './globals.css';

const display = localFont({ src: './fonts/display.woff2', variable: '--display', display: 'swap' });
const hand = localFont({ src: './fonts/serif-italic.woff2', style: 'italic', variable: '--hand', display: 'swap' });
const sans = localFont({ src: [{ path: './fonts/sans.woff2', weight: '400' }, { path: './fonts/sans-bold.woff2', weight: '700' }], variable: '--sans', display: 'swap' });

const title = `${profile.name}, ${profile.role}`;

export const metadata = {
  metadataBase: new URL(url),
  title: { default: title, template: `%s | ${profile.name}` },
  description: profile.summary,
  openGraph: { type: 'website', siteName: profile.name, locale: 'en_GB', images: [{ url: '/share.jpg', width: 1200, height: 630, alt: 'A white owl-faced stag with one great wing, standing in a moonlit forest' }] },
  twitter: { card: 'summary_large_image' },
};
export const viewport = { themeColor: '#071513' };

const person = {
  '@context': 'https://schema.org', '@type': 'Person', name: profile.name, url, jobTitle: profile.role, email: `mailto:${profile.email}`,
  address: profile.location, knowsAbout: groups.map(g => g.title), sameAs: links.map(l => l.url),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-mode="nox" data-scroll-behavior="smooth" className={`${display.variable} ${hand.variable} ${sans.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: readLight }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replaceAll('<', '\\u003c') }} />
        <a className="skip" href="#main">Skip to content</a>
        <Nav name={profile.name} nav={nav} />
        <main id="main">{children}</main>
        <footer><div className="in">
          <p>© {new Date().getFullYear()} {profile.name}. Built with Next.js and React. The creatures are original designs. This is a fan-style theme, not affiliated with Warner Bros. or J.K. Rowling.</p>
          <Spells />
        </div></footer>
        <Magic articles={articles.map(({ title, url }) => ({ title, url }))} />
      </body>
    </html>
  );
}
