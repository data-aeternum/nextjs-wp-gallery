import Link from 'next/link';

// A linked list of post titles, each with a one-line summary underneath.
export default function TitleList({ items, basePath }) {
  if (items.length === 0) {
    return <p className="muted">Nothing here yet.</p>;
  }
  return (
    <ul className="title-list">
      {items.map(({ id, title, subtitle }) => (
        <li key={id}>
          <Link href={`/${basePath}/${id}`}>{title}</Link>
          <span className="muted">{subtitle}</span>
        </li>
      ))}
    </ul>
  );
}
