'use client';

import { useEffect, useState } from 'react';
import { typo } from '@/site';

const attribute = (selector: string, name: string) => document.querySelector(selector)?.getAttribute(name) ?? '';

const read = (): [string, string][] => {
  const count = (selector: string) => document.querySelectorAll(selector).length;
  const description = attribute('meta[name=description]', 'content');
  const types = [...document.querySelectorAll('script[type="application/ld+json"]')].flatMap(script => {
    const data = JSON.parse(script.textContent!);
    return (data['@graph'] ?? [data]).map((node: Record<string, string>) => node['@type']);
  });
  return [
    ['Заголовок в поиске', `${document.title} (${document.title.length} знаков)`],
    ['Описание', `${description} (${description.length} знаков)`],
    ['Основной адрес', attribute('link[rel=canonical]', 'href')],
    ['Заголовки на странице', `H1: ${count('h1')}, H2: ${count('h2')}, H3: ${count('h3')}`],
    ['Ссылки внутри сайта', String(count('a[href^="/"]'))],
    ['Микроразметка', types.join(', ')]
  ];
};

export default function XRay() {
  const [facts, setFacts] = useState<[string, string][]>();

  useEffect(() => () => document.documentElement.removeAttribute('data-xray'), []);

  const toggle = () => setFacts(document.documentElement.toggleAttribute('data-xray') ? read() : undefined);

  return (
    <section className="wrap block split">
      <div>
        <h2>{typo('Посмотрите на страницу глазами поисковика')}</h2>
        <p>
          {typo(
            'Включите разметку и пролистайте страницу: увидите, какие заголовки и данные получают Яндекс и Google.'
          )}
        </p>
        <p>
          <button type="button" className="button" aria-pressed={Boolean(facts)} onClick={toggle}>
            {facts ? 'Скрыть разметку' : 'Показать разметку'}
          </button>
        </p>
      </div>
      <dl className="xray" aria-live="polite">
        {facts?.map(([name, value]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
