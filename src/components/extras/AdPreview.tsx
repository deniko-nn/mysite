'use client';

import { useState } from 'react';
import { typo } from '@/site';

const networks = {
  yandex: {
    heading: 'Напишите своё объявление',
    note: 'В Директе заголовок до 56 знаков, текст до 81. Знаки препинания в тексте считаются отдельно, их может быть до 15.',
    title: 56,
    text: 81,
    // Директ не включает знаки препинания в лимит текста
    count: (text: string) => text.replace(/[!,.;:"]/g, '').length
  },
  google: {
    heading: 'Проверьте объявление для Google',
    note: 'Один заголовок до 30 знаков, описание до 90. В объявление загружают до 15 заголовков и 4 описаний, а Google подбирает сочетания сам.',
    title: 30,
    text: 90,
    count: (text: string) => text.length
  }
};

function Limit({ used, max }: { used: number; max: number }) {
  return (
    <span className="limit">
      <i style={{ '--used': Math.min(1, used / max) } as React.CSSProperties} />
      <output>{used > max ? `на ${used - max} больше лимита` : `${used} из ${max}`}</output>
    </span>
  );
}

export default function AdPreview({ network }: { network: keyof typeof networks }) {
  const { heading, note, count, ...max } = networks[network];
  const [title, setTitle] = useState('Ремонт квартир под ключ');
  const [text, setText] = useState('Смета за день, договор, свои бригады. Приедем на замер.');

  return (
    <section className="wrap block split">
      <div>
        <h2>{typo(heading)}</h2>
        <p>{typo(note)}</p>
        <label className="field">
          Заголовок
          <input value={title} onChange={event => setTitle(event.target.value)} />
          <Limit used={title.length} max={max.title} />
        </label>
        <label className="field">
          Текст
          <textarea rows={3} value={text} onChange={event => setText(event.target.value)} />
          <Limit used={count(text)} max={max.text} />
        </label>
      </div>
      <figure className="ad">
        <figcaption>Так его увидят в поиске</figcaption>
        <div>
          <p>Реклама</p>
          <p className="ad__title">{title.length > max.title ? `${title.slice(0, max.title).trimEnd()}…` : title}</p>
          <p>адрес вашего сайта</p>
          <p>{count(text) > max.text ? `${text.slice(0, max.text).trimEnd()}…` : text}</p>
        </div>
      </figure>
    </section>
  );
}
