import type { Metadata } from 'next';
import Link from 'next/link';
import ServiceEffect from '@/components/ServiceEffect';
import Title from '@/components/Title';
import Typing from '@/components/Typing';
import { site, typo } from '@/site';

export const metadata: Metadata = { title: { absolute: `Страница не найдена — ${site.name}` } };

const queries = [
  'куда делась страница',
  'страница ушла за хлебом',
  'кто удалил страницу признавайтесь',
  'у меня всё открывается',
  'сайт за один вечер отзывы выживших',
  'ии удалил страницу что делать',
  'как выйти с 404'
];

const found = [
  ['1 место', 'страница есть, открывается, проверено', 'Главная', '/'],
  ['2 место', 'страницы, которые не теряются', 'Все услуги', '/uslugi/'],
  ['3 место', 'сайты, которые нашлись', 'Кейсы', '/keysy/']
];

// Пародия на первый экран главной: там сайт на первом месте в поиске, здесь на 404-м
export default function NotFound() {
  return (
    <section className="service-hero">
      <ServiceEffect slug="pravki-na-sayte" />
      <div className="wrap">
        <Title>404-е место. Ниже не бывает</Title>
        <p className="lead">
          {typo(
            'Этой страницы нет ни на сайте, ни в поиске. Даже на второй странице Google, а там лежит всё, что люди потеряли.'
          )}
        </p>
        <div className="search">
          <p>{typo('Вместе с вами сейчас ищут:')}</p>
          <div className="search__line">
            <span className="search__field">
              <span className="sr-only">{queries[0]}</span>
              <Typing phrases={queries} />
            </span>
            <Link className="button" href="/">
              Хочу отсюда уйти
            </Link>
          </div>
          <ul className="search__rows">
            {found.map(([place, text, name, path]) => (
              <li key={place}>
                <Link href={path}>
                  <b>{place}</b>
                  <span>{typo(text)}</span>
                  <span className="search__service">{name}</span>
                </Link>
              </li>
            ))}
            <li>
              <div>
                <b>4–403</b>
                <span>{typo('сайты, до которых никто не долистал')}</span>
              </div>
            </li>
            <li>
              <div aria-current="page">
                <b>404 место</b>
                <span>{typo('страница-невидимка, зато без очереди')}</span>
                <span className="search__service">Вы здесь</span>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
