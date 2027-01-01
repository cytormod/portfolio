import Link from 'next/link';

export default function Achievement({ before, highlight, after, url }) {
  return <>{before} {url ? <Link href={url}>{highlight}</Link> : highlight}{after && ` ${after}`}</>;
}
