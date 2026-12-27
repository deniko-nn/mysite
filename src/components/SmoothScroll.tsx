'use client';

import { useEffect } from 'react';

// Колесо мыши прокручивает страницу плавно. На сенсорном экране прокрутка и так плавная, поэтому там библиотека не грузится
export default function SmoothScroll() {
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    let stop = false;
    let destroy = () => {
      stop = true;
    };
    import('lenis').then(({ default: Lenis }) => {
      if (stop) return;
      // Поля со своей прокруткой крутятся сами, а переход по ссылке гасит разгон
      const lenis = new Lenis({ autoRaf: true, allowNestedScroll: true, stopInertiaOnNavigate: true });
      // Кнопка «Назад» возвращает на прежнее место, и недокрученное колесо не должно увести с него
      const still = () => lenis.reset();
      addEventListener('popstate', still);
      destroy = () => {
        removeEventListener('popstate', still);
        lenis.destroy();
      };
    });
    return () => destroy();
  }, []);

  return null;
}
