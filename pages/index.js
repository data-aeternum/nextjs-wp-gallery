// Import the shared page metadata component.
import Head from 'next/head';
// Import the client-side navigation component.
import Link from 'next/link';
// Import the shared site layout and its title.
import Layout, { siteTitle } from '../components/layout';
// Import the reusable linked list of titles.
import TitleList from '../components/titleList';
// Import the data function that reads the WordPress custom REST API endpoints.
import { getSortedList } from '../lib/data';

// Run at build time, then again in the background at most once every
// 60 seconds (Incremental Static Regeneration), so new or edited WordPress
// content appears without a redeploy.
export async function getStaticProps() {
  const artworks = await getSortedList('artworks');
  const artists = await getSortedList('artists');
  const museums = await getSortedList('museums');
  return {
    props: {
      artworks,
      artists,
      museums,
    },
    revalidate: 60,
  };
}

// The three sections shown on the home page, one per custom post type.
const sections = [
  { key: 'artworks', heading: 'Artworks' },
  { key: 'artists', heading: 'Artists' },
  { key: 'museums', heading: 'Museums' },
];

// Render the homepage: an introduction and three lists of linked titles.
export default function Home(props) {
  return (
    <Layout>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className="hero">
        <h1>A small gallery of great works</h1>
        <p>
          Hello, I'm Tad MacPherson, wishing I was in Maui right now! Every
          artwork, artist and museum below is a WordPress custom post type with
          its own custom fields, delivered as JSON by a custom SQL query in my
          WordPress child theme.
        </p>
      </section>
      <div className="columns">
        {sections.map(({ key, heading }) => (
          <section className="card" key={key}>
            <h2>
              <Link href={`/${key}`}>{heading}</Link>
            </h2>
            <TitleList items={props[key]} basePath={key} />
          </section>
        ))}
      </div>
    </Layout>
  );
}
