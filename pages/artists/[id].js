import Head from 'next/head';
import Link from 'next/link';
import Layout from '../../components/layout';
import TitleList from '../../components/titleList';
import { getAllIds, getData, getArtworksWhere } from '../../lib/data';

// Build one page per artist, kept current with ISR (60 seconds).
export async function getStaticProps({ params }) {
  const itemData = await getData('artists', params.id);
  if (!itemData) {
    return { notFound: true, revalidate: 60 };
  }

  // The artworks in the gallery by this artist.
  const works = await getArtworksWhere((art) => art.artist === itemData.post_title);

  return {
    props: {
      itemData,
      works,
    },
    revalidate: 60,
  };
}

export async function getStaticPaths() {
  const paths = await getAllIds('artists');
  return {
    paths,
    fallback: 'blocking',
  };
}

export default function Artist({ itemData, works }) {
  return (
    <Layout>
      <Head>
        <title>{itemData.post_title}</title>
      </Head>
      <article className="detail">
        <p className="eyebrow">Artist</p>
        <h1>{itemData.post_title}</h1>
        <dl className="fields">
          <div>
            <dt>Nationality</dt>
            <dd>{itemData.nationality}</dd>
          </div>
          <div>
            <dt>Born</dt>
            <dd>{itemData.birth_year}</dd>
          </div>
          <div>
            <dt>Died</dt>
            <dd>{itemData.death_year}</dd>
          </div>
          <div>
            <dt>Movement</dt>
            <dd>{itemData.movement}</dd>
          </div>
        </dl>
        {/* The post content is HTML from the WordPress editor. */}
        <div className="body" dangerouslySetInnerHTML={{ __html: itemData.post_content }} />
        <h2>In the gallery</h2>
        <TitleList items={works} basePath="artworks" />
        <p>
          <Link href="/artists">← All artists</Link>
        </p>
      </article>
    </Layout>
  );
}
