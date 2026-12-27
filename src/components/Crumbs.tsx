import Link from 'next/link';
import { abs } from '@/site';
import JsonLd from './JsonLd';

export default function Crumbs({ trail }: { trail: [name: string, path: string][] }) {
  const all: typeof trail = [['Главная', '/'], ...trail];
  return (
    <nav className="crumbs" aria-label="Путь к странице">
      <ol>
        {all.map(([name, path], index) => (
          <li key={path}>
            {index < all.length - 1 ? <Link href={path}>{name}</Link> : <span aria-current="page">{name}</span>}
          </li>
        ))}
      </ol>
      <JsonLd
        data={{
          '@type': 'BreadcrumbList',
          itemListElement: all.map(([name, path], index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name,
            item: abs(path)
          }))
        }}
      />
    </nav>
  );
}
