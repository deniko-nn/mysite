'use client';

import Form from 'next/form';
import Link from 'next/link';
import { lazy, Suspense, useRef, useState } from 'react';
import { servicePath } from '@/services';
import { typo } from '@/site';
import TextType from './react-bits/TextType';
import Title from './Title';
import { useArt } from './useArt';

const LaserFlow = lazy(() => import('./react-bits/LaserFlow'));

const samples = [
  'ремонт квартир под ключ',
  'стоматология рядом',
  'доставка цветов сегодня',
  'установка кондиционеров',
  'бухгалтер для ИП',
  'автосервис рядом'
];

const rows = [
  ['Реклама', 'ваше объявление над результатами поиска', 'Контекстная реклама', 'kontekstnaya-reklama'],
  ['Поиск', 'ваш сайт в обычной выдаче', 'SEO-продвижение', 'seo-prodvizhenie'],
  ['Сайт', 'страница, которая отвечает на запрос и принимает заявку', 'Сайты на коде', 'sayty-na-kode']
];

export default function SearchHero() {
  const panel = useRef<HTMLDivElement>(null);
  const art = useArt();
  const [typed, setTyped] = useState('');
  const [focused, setFocused] = useState(false);
  const [sample, setSample] = useState(0);

  const query = typed.trim() || (art ? samples[sample] : 'ваш запрос');
  // Кто отключил анимацию в системе, видит один пример вместо смены
  const calm = !!art && matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <section className="hero" data-art={art}>
      {art === 'live' && (
        <div className="hero__art" aria-hidden="true">
          <Suspense>
            {/* На телефоне луч идёт у края, мимо текста, и рисуется легче, чтобы не тратить батарею */}
            <LaserFlow
              surfaceRef={panel}
              color="#5A3DFF"
              {...(innerWidth < 700 ? { beamPosition: 0.875, dpr: 1 } : { beamPosition: 0.8 })}
            />
          </Suspense>
        </div>
      )}
      <div className="wrap hero__copy">
        <Title>Разработка сайтов, которые находят в поиске</Title>
        <p className="lead">
          {typo(
            'Делаю сайты на коде и на конструкторах, поднимаю их в поиске и привожу клиентов из рекламы Яндекса и Google.'
          )}
        </p>
      </div>
      <div className="wrap">
        <div className="search" ref={panel}>
          <Form
            action="/kontakty/"
            className="search__form"
            onSubmit={event => {
              // Своего запроса нет: в заявку идёт тот, что сейчас в бегущей строке
              if (!typed.trim()) event.currentTarget.q.value = samples[sample];
            }}
          >
            <label htmlFor="q">{typo('По какому запросу вас должны находить?')}</label>
            <div className="search__line">
              <input
                id="q"
                name="q"
                autoComplete="off"
                enterKeyHint="go"
                maxLength={120}
                value={typed}
                onChange={event => setTyped(event.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => {
                  setFocused(false);
                  setSample(0);
                }}
              />
              {art && !focused && !typed && (
                <TextType
                  className="search__sample"
                  aria-hidden="true"
                  data-nosnippet=""
                  text={calm ? samples[0] : samples}
                  loop={!calm}
                  typingSpeed={55}
                  deletingSpeed={24}
                  pauseDuration={2600}
                  cursorStyle="bar"
                  cursorColor="#39FF14"
                  onSentenceComplete={(_, index) => setSample((index + 1) % samples.length)}
                />
              )}
              <button className="button">Хочу здесь быть</button>
            </div>
          </Form>
          <ul className="search__rows">
            {rows.map(([place, text, service, slug]) => (
              <li key={place}>
                <Link href={servicePath(slug)}>
                  <b>{place}</b>
                  <span>
                    <q>{query}</q> {typo(text)}
                  </span>
                  <span className="search__service">{service}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
