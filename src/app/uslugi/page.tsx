import Link from 'next/link';
import CodeOrBuilder from '@/components/CodeOrBuilder';
import Crumbs from '@/components/Crumbs';
import LeadSection from '@/components/LeadSection';
import ServiceScene from '@/components/ServiceScene';
import Title from '@/components/Title';
import { servicePath, services } from '@/services';
import { pageMeta, typo } from '@/site';

export const metadata = pageMeta(
  '/uslugi/',
  'Услуги: сайты, SEO, контекстная реклама, правки',
  'Сайты на коде и на конструкторах, SEO-продвижение, контекстная реклама в Яндекс Директе, реклама в Google Ads, правки на сайте. Чем услуги отличаются и какую выбрать.'
);

export default function Services() {
  return (
    <>
      <div className="wrap page-head">
        <Crumbs trail={[['Услуги', '/uslugi/']]} />
        <Title>Создание и продвижение сайтов</Title>
        <p className="lead">
          {typo('Сделать сайт, привести на него людей и поддерживать в порядке. Каждую услугу можно взять отдельно.')}
        </p>
      </div>
      <ul className="wrap block cards">
        {services.map(({ slug, name, lead }) => (
          <li key={slug}>
            <Link href={servicePath(slug)}>
              <ServiceScene slug={slug} />
              <div>
                <h2>{name}</h2>
                <p>{typo(lead)}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <CodeOrBuilder />
      <LeadSection />
    </>
  );
}
