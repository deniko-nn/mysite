'use client';

import { useEffect, useState } from 'react';
import { typo } from '@/site';

const labels = ['до первого экрана', 'со шрифтами и анимацией'];

export default function SpeedCheck() {
  // Место под числа занято сразу: блок не растёт и не сбивает переход к разделам ниже
  const [values, setValues] = useState(['…', '…']);

  useEffect(() => {
    const timer = setTimeout(() => {
      const paint = performance.getEntriesByName('first-contentful-paint')[0]?.startTime;
      const files = ['navigation', 'resource'].flatMap(
        type => performance.getEntriesByType(type) as PerformanceResourceTiming[]
      );
      const weight = files.reduce((sum, file) => sum + file.encodedBodySize, 0);
      if (!paint) return;
      setValues([
        `${(paint / 1000).toLocaleString('ru', { maximumFractionDigits: 1 })} с`,
        `${Math.round(weight / 1024)} КБ`
      ]);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="block bench split">
      <div>
        <h2>{typo('Этот сайт тоже на коде')}</h2>
        <p>{typo('Вот как он открылся у вас: на вашем устройстве и вашем интернете. Числа посчитал ваш браузер.')}</p>
      </div>
      <dl className="speed">
        {labels.map((label, index) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{values[index]}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
