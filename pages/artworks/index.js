import Head from 'next/head';
import Layout from '../../components/layout';
import TitleList from '../../components/titleList';
import { getSortedList } from '../../lib/data';

// Build the list of artworks from WordPress, refreshing at most every 60 seconds (ISR).
export async function getStaticProps() {
  const items = await getSortedList('artworks');
  return {
    props: {
      items,
    },
    revalidate: 60,
  };
}

export default function ArtworksList({ items }) {
  return (
    <Layout>
      <Head>
        <title>Artworks</title>
      </Head>
      <section className="hero">
        <h1>Artworks</h1>
        <p>Five famous works, each with its artist, year, medium and museum.</p>
      </section>
      <section className="card">
        <TitleList items={items} basePath="artworks" />
      </section>
    </Layout>
  );
}
