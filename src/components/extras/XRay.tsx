'use client';

import { useEffect, useState } from 'react';
import { typo } from '@/site';

const signs = (text: string) =>
  `${text} (${text.length} ${{ one: 'знак', few: 'знака' }[new Intl.PluralRules('ru').select(text.length) as string] ?? 'знаков'})`;

const attribute = (selector: string, name: string) => document.querySelector(selector)?.getAttribute(name) ?? '';

const read = (): [string, string][] => {
  const count = (selector: string) => document.querySelectorAll(selector).length;
  const types = [...document.querySelectorAll('script[type="application/ld+json"]')].flatMap(script => {
    const data = JSON.parse(script.textContent!);
    return (data['@graph'] ?? [data]).map((node: Record<string, string>) => node['@type']);
  });
  return [
    ['Заголовок в поиске', signs(document.title)],
    ['Описание', signs(attribute('meta[name=description]', 'content'))],
    ['Основной адрес', attribute('link[rel=canonical]', 'href')],
    ['Заголовки на странице', `H1: ${count('h1')}, H2: ${count('h2')}, H3: ${count('h3')}`],
    ['Ссылки внутри сайта', String(count('a[href^="/"]'))],
    ['Микроразметка', types.join(', ')]
  ];
};

export default function XRay() {
  const [facts, setFacts] = useState<[string, string][]>([]);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    setFacts(read());
    return () => document.documentElement.removeAttribute('data-xray');
  }, []);

  return (
    <section className="block bench split">
      <div>
        <h2>{typo('Посмотрите на страницу глазами поисковика')}</h2>
        <p>
          {typo(
            'Вот что Яндекс и Google получают с этой страницы. Включите разметку и пролистайте её: увидите заголовки.'
          )}
        </p>
        <p>
          <button
            type="button"
            className="button"
            aria-pressed={shown}
            onClick={() => setShown(document.documentElement.toggleAttribute('data-xray'))}
          >
            {shown ? 'Скрыть разметку' : 'Показать разметку'}
          </button>
        </p>
      </div>
      <dl className="xray">
        {facts.map(([name, value]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
