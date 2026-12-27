import Link from 'next/link';
import { type Case, casePath, cases } from '@/cases';
import CaseCards, { CasePhoto } from '@/components/CaseCards';
import Compare from '@/components/Compare';
import Crumbs from '@/components/Crumbs';
import JsonLd from '@/components/JsonLd';
import LeadSection from '@/components/LeadSection';
import Title from '@/components/Title';
import Rebuild from '@/components/extras/Rebuild';
import { bySlug, servicePath } from '@/services';
import { abs, pageMeta, typo } from '@/site';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => cases.map(({ slug }) => ({ slug }));

const find = (slug: string) => cases.find(item => item.slug === slug) as Case;

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const { title, description } = find(slug);
  return pageMeta(casePath(slug), title, description);
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const { name, h1, description, url, photo, service, lead, chapters } = find(slug);
  const index = cases.findIndex(item => item.slug === slug);
  const others = [1, 2].map(step => cases[(index + step) % cases.length].slug);
  return (
    <>
      <JsonLd
        data={{
          '@type': 'CreativeWork',
          name: h1,
          description,
          url: abs(casePath(slug)),
          image: abs(`/cases/${slug}.webp`),
          creator: { '@id': abs('/#company') }
        }}
      />
      <div className="wrap page-head">
        <Crumbs
          trail={[
            ['Кейсы', '/keysy/'],
            [name, casePath(slug)]
          ]}
        />
        <Title>{h1}</Title>
        <p className="lead">{typo(lead)}</p>
      </div>

      <section className="wrap block split story">
        <div>
          {slug === 'avtobit24' ? (
            <Compare
              before={{
                file: 'avtobit24-old-desktop',
                name: 'Tilda',
                alt: 'Первый экран старого сайта АвтоБит24 на Tilda'
              }}
              after={{ file: slug, name: 'Свой код', alt: photo }}
              width={1200}
              height={750}
            />
          ) : (
            <CasePhoto slug={slug} sizes="(min-width: 960px) 56vw, calc(100vw - 40px)" alt={photo} eager />
          )}
          <p className="buttons">
            <a className="button" href={url} target="_blank">
              Открыть {new URL(url).host}
            </a>
            {service && <Link href={servicePath(service)}>Услуга: {bySlug(service).name}</Link>}
          </p>
        </div>
        <div>
          {chapters.map(([title, text]) => (
            <section key={title} className="plate">
              <h2>{typo(title)}</h2>
              <p>{typo(text)}</p>
            </section>
          ))}
        </div>
      </section>

      {slug === 'avtobit24' && <Rebuild />}

      <LeadSection service={service && bySlug(service).name} />

      <section className="wrap block">
        <h2>Другие кейсы</h2>
        <CaseCards slugs={others} />
      </section>
    </>
  );
}
