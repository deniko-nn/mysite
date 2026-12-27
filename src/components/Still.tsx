'use client';

import type { StaticImageData } from 'next/image';
import { useEffect, useRef } from 'react';

// Снимок фона для устройств без видеокарты. Рисуется на canvas, как и живой фон: картинку такого размера
// браузер принял бы за главное содержимое страницы и мерил бы скорость по ней, а не по заголовку
export default function Still({ image }: { image: StaticImageData }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const picture = new Image();
    picture.src = image.src;
    picture.decode().then(
      () => {
        // Холст в обычной памяти: сбой видеокарты его не сотрёт
        canvas.current?.getContext('2d', { willReadFrequently: true })?.drawImage(picture, 0, 0);
        canvas.current?.classList.add('ready'); // заставка ждёт эту метку
      },
      () => {} // картинка не загрузилась: остаётся тёмный фон страницы
    );
  }, [image]);

  return <canvas ref={canvas} className="still" width={image.width} height={image.height} />;
}
