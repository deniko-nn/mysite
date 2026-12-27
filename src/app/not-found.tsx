import type { Metadata } from 'next';
import Link from 'next/link';
import ServiceList from '@/components/ServiceList';
import Title from '@/components/Title';
import { site, typo } from '@/site';

export const metadata: Metadata = { title: { absolute: `Страница не найдена — ${site.name}` } };

export default function NotFound() {
  return (
    <>
      <div className="wrap page-head">
        <Title>По этому адресу ничего нет</Title>
        <p className="lead">
          {typo('Страницу могли переименовать или удалить. Начните с главной или выберите услугу.')}
        </p>
        <p>
          <Link className="button button--big" href="/">
            На главную
          </Link>
        </p>
      </div>
      <ServiceList />
    </>
  );
}
