import Head from 'next/head';
import Link from 'next/link';
import Layout from '../../components/layout';
import TitleList from '../../components/titleList';
import { getAllIds, getData, getArtworksWhere } from '../../lib/data';

// Build one page per museum, kept current with ISR (60 seconds).
export async function getStaticProps({ params }) {
  const itemData = await getData('museums', params.id);
  if (!itemData) {
    return { notFound: true, revalidate: 60 };
  }

  // The artworks in the gallery held by this museum.
  const works = await getArtworksWhere((art) => art.museum.startsWith(itemData.post_title));

  return {
    props: {
      itemData,
      works,
    },
    revalidate: 60,
  };
}

export async function getStaticPaths() {
  const paths = await getAllIds('museums');
  return {
    paths,
    fallback: 'blocking',
  };
}

export default function Museum({ itemData, works }) {
  return (
    <Layout>
      <Head>
        <title>{itemData.post_title}</title>
      </Head>
      <article className="detail">
        <p className="eyebrow">Museum</p>
        <h1>{itemData.post_title}</h1>
        <dl className="fields">
          <div>
            <dt>City</dt>
            <dd>{itemData.city}</dd>
          </div>
          <div>
            <dt>Country</dt>
            <dd>{itemData.country}</dd>
          </div>
          <div>
            <dt>Established</dt>
            <dd>{itemData.year_established}</dd>
          </div>
          <div>
            <dt>Collection focus</dt>
            <dd>{itemData.collection_focus}</dd>
          </div>
        </dl>
        {/* The post content is HTML from the WordPress editor. */}
        <div className="body" dangerouslySetInnerHTML={{ __html: itemData.post_content }} />
        <h2>In the gallery</h2>
        <TitleList items={works} basePath="artworks" />
        <p>
          <Link href="/museums">← All museums</Link>
        </p>
      </article>
    </Layout>
  );
}
