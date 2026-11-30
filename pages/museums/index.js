import Head from 'next/head';
import Layout from '../../components/layout';
import TitleList from '../../components/titleList';
import { getSortedList } from '../../lib/data';

// Build the list of museums from WordPress, refreshing at most every 60 seconds (ISR).
export async function getStaticProps() {
  const items = await getSortedList('museums');
  return {
    props: {
      items,
    },
    revalidate: 60,
  };
}

export default function MuseumsList({ items }) {
  return (
    <Layout>
      <Head>
        <title>Museums</title>
      </Head>
      <section className="hero">
        <h1>Museums</h1>
        <p>Where each of the works can be seen today.</p>
      </section>
      <section className="card">
        <TitleList items={items} basePath="museums" />
      </section>
    </Layout>
  );
}
