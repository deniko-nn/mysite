'use client';

import { useEffect, useState } from 'react';
import { typo } from '@/site';

export default function SpeedCheck() {
  const [facts, setFacts] = useState<[string, string][]>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      const paint = performance.getEntriesByName('first-contentful-paint')[0]?.startTime;
      const files = ['navigation', 'resource'].flatMap(
        type => performance.getEntriesByType(type) as PerformanceResourceTiming[]
      );
      const weight = files.reduce((sum, file) => sum + file.encodedBodySize, 0);
      if (!paint) return;
      setFacts([
        [`${(paint / 1000).toLocaleString('ru', { maximumFractionDigits: 1 })} с`, 'до первого экрана'],
        [`${Math.round(weight / 1024)} КБ`, 'со шрифтами и анимацией']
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
        {facts.map(([value, label]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
