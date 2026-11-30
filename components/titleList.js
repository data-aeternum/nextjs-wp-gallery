import Image from 'next/image';
import Link from 'next/link';

// A linked list of post titles, each with a one-line summary underneath,
// and a small thumbnail when the post has a featured image.
export default function TitleList({ items, basePath }) {
  if (items.length === 0) {
    return <p className="muted">Nothing here yet.</p>;
  }
  return (
    <ul className="title-list">
      {items.map(({ id, title, subtitle, image }) => (
        <li key={id} className={image ? 'has-thumb' : ''}>
          {image && (
            <Link href={`/${basePath}/${id}`} className="thumb" tabIndex={-1} aria-hidden="true">
              <Image src={image} alt="" fill sizes="64px" unoptimized />
            </Link>
          )}
          <span>
            <Link href={`/${basePath}/${id}`}>{title}</Link>
            <span className="muted">{subtitle}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
