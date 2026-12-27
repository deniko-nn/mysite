import Link from 'next/link';
import { casePath, cases } from '@/cases';
import { basePath, typo } from '@/site';

// Телефону хватает маленького файла. eager: фото видно сразу, поэтому оно грузится первым
export function CasePhoto({ slug, sizes, alt, eager }: { slug: string; sizes: string; alt: string; eager?: boolean }) {
  return (
    <img
      src={`${basePath}/cases/${slug}.webp`}
      srcSet={`${basePath}/cases/${slug}-720.webp 720w, ${basePath}/cases/${slug}.webp 1280w`}
      sizes={sizes}
      width={1280}
      height={800}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
    />
  );
}

export default function CaseCards({
  slugs = cases.map(({ slug }) => slug),
  as: Name = 'h3'
}: {
  slugs?: string[];
  as?: 'h2' | 'h3';
}) {
  return (
    <ul className="works">
      {cases
        .filter(({ slug }) => slugs.includes(slug))
        .map(({ slug, name, works, summary }, index) => (
          <li key={slug}>
            <Link href={casePath(slug)}>
              <CasePhoto
                slug={slug}
                sizes="(min-width: 1000px) 56vw, calc(100vw - 40px)"
                alt=""
                eager={Name === 'h2' && !index}
              />
              <div>
                <Name>{name}</Name>
                <p>{works}</p>
                <p>{typo(summary)}</p>
              </div>
            </Link>
          </li>
        ))}
    </ul>
  );
}
