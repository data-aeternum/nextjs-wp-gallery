import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import Layout from '../../components/layout';
import { getAllIds, getData, findByTitle } from '../../lib/data';

// Build one page per artwork. With ISR, the page is rebuilt in the background
// at most every 60 seconds, and a new artwork's page is built on its first visit.
export async function getStaticProps({ params }) {
  const itemData = await getData('artworks', params.id);
  if (!itemData) {
    return { notFound: true, revalidate: 60 };
  }

  // Link to the matching artist and museum posts, when they exist.
  const artistLink = await findByTitle('artists', (title) => title === itemData.artist);
  const museumLink = await findByTitle('museums', (title) => itemData.museum.startsWith(title));

  return {
    props: {
      itemData,
      artistLink,
      museumLink,
    },
    revalidate: 60,
  };
}

export async function getStaticPaths() {
  const paths = await getAllIds('artworks');
  return {
    paths,
    fallback: 'blocking',
  };
}

export default function Artwork({ itemData, artistLink, museumLink }) {
  return (
    <Layout>
      <Head>
        <title>{itemData.post_title}</title>
      </Head>
      <article className="detail">
        <p className="eyebrow">Artwork</p>
        <h1>{itemData.post_title}</h1>
        {itemData.image_url && (
          <figure className="artwork-image">
            <Image
              src={itemData.image_url}
              unoptimized
              alt={itemData.post_title}
              width={1280}
              height={960}
              sizes="(max-width: 800px) 100vw, 760px"
              priority
            />
          </figure>
        )}
        <dl className="fields">
          <div>
            <dt>Artist</dt>
            <dd>
              {artistLink ? (
                <Link href={`/artists/${artistLink.id}`}>{itemData.artist}</Link>
              ) : (
                itemData.artist
              )}
            </dd>
          </div>
          <div>
            <dt>Year created</dt>
            <dd>{itemData.year_created}</dd>
          </div>
          <div>
            <dt>Medium</dt>
            <dd>{itemData.medium}</dd>
          </div>
          <div>
            <dt>Museum</dt>
            <dd>
              {museumLink ? (
                <Link href={`/museums/${museumLink.id}`}>{itemData.museum}</Link>
              ) : (
                itemData.museum
              )}
            </dd>
          </div>
        </dl>
        {/* The post content is HTML from the WordPress editor. */}
        <div className="body" dangerouslySetInnerHTML={{ __html: itemData.post_content }} />
        <p>
          <Link href="/artworks">← All artworks</Link>
        </p>
      </article>
    </Layout>
  );
}
