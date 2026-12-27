import type { Pair } from '@/services';
import { basePath, typo } from '@/site';
import Compare from '../Compare';

// Название, было, стало: подпись и число, по которому рисуется полоса
const facts: [string, [string, number], [string, number]][] = [
  ['Вес главной страницы', ['4,0 МБ', 4], ['0,3 МБ', 0.3]],
  ['Запросов к серверу', ['88', 88], ['27', 27]],
  ['Вес JavaScript', ['2,4 МБ', 2400], ['19 КБ', 19]],
  ['Файлов JavaScript', ['20', 20], ['2', 2]],
  ['Элементов в разметке', ['1 682', 1682], ['746', 746]],
  ['Загрузка страницы', ['2,5–3,1 с', 3.1], ['0,6–1,4 с', 1.4]]
];

const audit: Pair[] = [
  ['Страниц на сайте', '10, все в sitemap'],
  ['Первый экран на компьютере', '0,45 с'],
  ['Первый экран на телефоне, медленный 4G', '1,1 с'],
  ['Сдвиги при загрузке', 'Нет, показатель 0'],
  ['Разметка для поисковиков', 'Организация, вопросы и ответы, каталог услуг, хлебные крошки'],
  ['Защита', '8 заголовков: CSP, HSTS, запрет встраивания и другие'],
  ['Доступность', 'У всех картинок есть alt, все поля формы подписаны, по одному H1 на странице'],
  ['Ошибки', 'В консоли и в загрузке ресурсов на 10 страницах: 0']
];

const shots: [file: string, caption: string, alt: string][] = [
  [
    'services',
    'Главная: четыре направления с ценами',
    'Блок услуг нового сайта: CRM, сайты, продвижение, IT-инфраструктура'
  ],
  ['projects', 'Проекты: фильтр по отраслям', 'Страница проектов нового сайта с фильтром по отраслям'],
  ['tariffs', 'Тарифы: переключатель Битрикс24 и amoCRM', 'Страница тарифов Битрикс24 и amoCRM с переключателем'],
  ['partnership', 'Партнёрство: шаги и расчёт дохода', 'Страница партнёрской программы нового сайта']
];

// Подробности кейса АвтоБит24: цифры до и после, проверка и страницы нового сайта
export default function Rebuild() {
  return (
    <>
      <section className="block bench rebuild">
        <Compare
          before={{
            file: 'avtobit24-old-mobile',
            name: 'Tilda',
            alt: 'Первый экран старого сайта АвтоБит24 на телефоне'
          }}
          after={{
            file: 'avtobit24-new-mobile',
            name: 'Свой код',
            alt: 'Первый экран нового сайта АвтоБит24 на телефоне'
          }}
          width={520}
          height={1125}
        />
        <div>
          <h2>{typo('Было и стало')}</h2>
          <p className="bars__key" aria-hidden="true">
            <span>Tilda</span>
            <span>Свой код</span>
          </p>
          <ul className="bars">
            {facts.map(([name, was, now]) => (
              <li key={name}>
                <h3>{name}</h3>
                <p style={{ '--part': 1 } as React.CSSProperties}>
                  <span className="sr-only">Tilda: </span>
                  {was[0]}
                </p>
                <p style={{ '--part': now[1] / was[1] } as React.CSSProperties}>
                  <span className="sr-only">Свой код: </span>
                  {now[0]}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap block split">
        <h2>{typo('Проверка нового сайта')}</h2>
        <ul className="rows plate">
          {audit.map(([title, text]) => (
            <li key={title}>
              <h3>{typo(title)}</h3>
              <p>{typo(text)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap block">
        <h2>{typo('Новый сайт изнутри')}</h2>
        <ul className="shots">
          {shots.map(([file, caption, alt]) => (
            <li key={file}>
              <figure>
                <img
                  src={`${basePath}/cases/avtobit24-new-${file}.webp`}
                  width={1000}
                  height={700}
                  alt={alt}
                  loading="lazy"
                />
                <figcaption>{typo(caption)}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
