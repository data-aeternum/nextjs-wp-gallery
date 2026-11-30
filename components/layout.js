import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';

const name = 'Tad MacPherson';
export const siteTitle = 'The Gallery: Next.js + WordPress';

const navLinks = [
  { href: '/artworks', label: 'Artworks' },
  { href: '/artists', label: 'Artists' },
  { href: '/museums', label: 'Museums' },
];

export default function Layout({ children }) {
  const router = useRouter();

  return (
    <div className="page">
      <Head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="description"
          content="Artworks, artists and museums served by custom SQL queries in a headless WordPress site."
        />
        <meta name="og:title" content={siteTitle} />
      </Head>

      <header className="site-header">
        <Link href="/" className="brand">
          <Image
            priority
            src="/images/profile.jpg"
            className="avatar"
            height={44}
            width={44}
            alt=""
          />
          <span>
            <span className="brand-title">The Gallery</span>
            <span className="brand-sub">curated by {name}</span>
          </span>
        </Link>
        <nav className="site-nav">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={router.pathname.startsWith(href) ? 'active' : ''}
            >
              {label}
            </Link>
          ))}
        </nav>
      </header>

      <main className="content">{children}</main>

      <footer className="site-footer">
        Content from a headless WordPress site on Pantheon, served by three custom
        SQL queries and rendered with Next.js.
      </footer>
    </div>
  );
}
