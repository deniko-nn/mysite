'use client';

import { useRef, useState } from 'react';
import { basePath } from '@/site';

type Shot = { file: string; name: string; alt: string };
type Props = { before: Shot; after: Shot; width: number; height: number };

// Старый и новый сайт на одном месте. Границу двигают мышью, пальцем или стрелками на клавиатуре
export default function Compare({ before, after, width, height }: Props) {
  const [at, setAt] = useState(50);
  const held = useRef(at);

  const drag = ({ currentTarget, clientX }: React.PointerEvent<HTMLElement>) => {
    const box = currentTarget.getBoundingClientRect();
    setAt(Math.min(100, Math.max(0, ((clientX - box.left) / box.width) * 100)));
  };

  return (
    <div
      className="compare"
      style={{ '--at': `${at}%` } as React.CSSProperties}
      onPointerDown={event => {
        held.current = at;
        event.currentTarget.setPointerCapture(event.pointerId);
        if (event.pointerType === 'mouse') drag(event);
      }}
      onPointerMove={event => event.currentTarget.hasPointerCapture(event.pointerId) && drag(event)}
      // Палец прокручивает страницу, а не двигает границу: возвращаем её на место
      onPointerCancel={() => setAt(held.current)}
    >
      {[before, after].map(({ file, name, alt }) => (
        <figure key={file}>
          <img src={`${basePath}/cases/${file}.webp`} width={width} height={height} alt={alt} draggable={false} />
          <figcaption>{name}</figcaption>
        </figure>
      ))}
      <input
        type="range"
        aria-label="Граница между старым и новым сайтом"
        value={at}
        onChange={event => setAt(+event.target.value)}
      />
    </div>
  );
}
