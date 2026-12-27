import Link from 'next/link';
import CodeOrBuilder from '@/components/CodeOrBuilder';
import Crumbs from '@/components/Crumbs';
import LeadSection from '@/components/LeadSection';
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
      <ul className="wrap cards">
        {services.map(({ slug, name, lead }) => (
          <li key={slug}>
            <Link href={servicePath(slug)}>
              <h2>{name}</h2>
              <p>{typo(lead)}</p>
            </Link>
          </li>
        ))}
      </ul>
      <CodeOrBuilder />
      <LeadSection />
    </>
  );
}
