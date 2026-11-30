import Head from 'next/head';
import Layout from '../../components/layout';
import TitleList from '../../components/titleList';
import { getSortedList } from '../../lib/data';

// Build the list of artists from WordPress, refreshing at most every 60 seconds (ISR).
export async function getStaticProps() {
  const items = await getSortedList('artists');
  return {
    props: {
      items,
    },
    revalidate: 60,
  };
}

export default function ArtistsList({ items }) {
  return (
    <Layout>
      <Head>
        <title>Artists</title>
      </Head>
      <section className="hero">
        <h1>Artists</h1>
        <p>The painters and printmakers behind the works in the gallery.</p>
      </section>
      <section className="card">
        <TitleList items={items} basePath="artists" />
      </section>
    </Layout>
  );
}
