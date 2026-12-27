import { cases } from '@/cases';
import CaseCards from '@/components/CaseCards';
import Crumbs from '@/components/Crumbs';
import Faq from '@/components/Faq';
import JsonLd from '@/components/JsonLd';
import LeadSection from '@/components/LeadSection';
import ServiceEffect from '@/components/ServiceEffect';
import ServiceList from '@/components/ServiceList';
import Title from '@/components/Title';
import AdPreview from '@/components/extras/AdPreview';
import EditList from '@/components/extras/EditList';
import Platforms from '@/components/extras/Platforms';
import SpeedCheck from '@/components/extras/SpeedCheck';
import XRay from '@/components/extras/XRay';
import { bySlug, servicePath, services } from '@/services';
import { abs, pageMeta, typo } from '@/site';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const { title, description } = bySlug(slug);
  return pageMeta(servicePath(slug), title, description);
}

const extras: Record<string, React.ReactNode> = {
  'sayty-na-kode': <SpeedCheck />,
  'sayty-na-konstruktorah': <Platforms />,
  'seo-prodvizhenie': <XRay />,
  'kontekstnaya-reklama': <AdPreview network="yandex" />,
  'reklama-google': <AdPreview network="google" />,
  'pravki-na-sayte': <EditList />
};

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = bySlug(slug);
  const path = servicePath(slug);
  const done = cases.filter(item => item.service === slug).map(item => item.slug);
  return (
    <>
      <JsonLd
        data={{
          '@type': 'Service',
          name: service.h1,
          description: service.description,
          url: abs(path),
          provider: { '@id': abs('/#company') }
        }}
      />
      <section className="service-hero">
        <ServiceEffect slug={slug} />
        <div className="wrap">
          <Crumbs
            trail={[
              ['Услуги', '/uslugi/'],
              [service.name, path]
            ]}
          />
          <Title>{service.h1}</Title>
          <p className="lead">{typo(service.lead)}</p>
          <p>
            <a className="button button--big" href="#zayavka">
              Обсудить задачу
            </a>
          </p>
        </div>
      </section>

      <section className="wrap block split">
        <h2>{typo('Что входит в работу')}</h2>
        <ul className="rows plate">
          {service.includes.map(([title, text]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{typo(text)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap block fit">
        <div>
          <h2>Кому подойдёт</h2>
          <ul>
            {service.fit.map(text => (
              <li key={text}>{typo(text)}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2>{typo('Когда лучше не брать')}</h2>
          <ul>
            {service.unfit.map(text => (
              <li key={text}>{typo(text)}</li>
            ))}
          </ul>
        </div>
      </section>

      {extras[slug]}

      {done.length > 0 && (
        <section className="wrap block">
          <h2>{typo('Кейс по этой услуге')}</h2>
          <CaseCards slugs={done} />
        </section>
      )}

      <section className="wrap block price">
        <h2>{typo('От чего зависит цена')}</h2>
        <ul>
          {service.price.map(([title, text]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{typo(text)}</p>
            </li>
          ))}
        </ul>
      </section>

      <Faq items={service.faq} />
      <LeadSection service={service.name} />

      <section className="block">
        <h2 className="wrap">Другие услуги</h2>
        <ServiceList slugs={service.related} />
      </section>
    </>
  );
}
