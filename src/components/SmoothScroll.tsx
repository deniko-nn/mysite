'use client';

import type Lenis from 'lenis';
import { usePathname } from 'next/navigation';
import { useLayoutEffect } from 'react';

// Колесо мыши прокручивает страницу плавно. На сенсорном экране прокрутка и так плавная, поэтому там библиотека не грузится
export default function SmoothScroll() {
  const pathname = usePathname();

  // На каждой странице всё начинается заново: разгон с прошлой увёл бы новую сверху
  useLayoutEffect(() => {
    let lenis: Lenis | undefined;
    let gone = false;

    // Щелчок по адресу, который уже открыт, Next пропускает, а следующую страницу после него открывает не сверху.
    // Поэтому такой щелчок до него не доходит: прокручиваем сами, к разделу или наверх.
    // «К содержанию» переносит ещё и фокус, её выполняет браузер
    const jump = (event: MouseEvent) => {
      const link = (event.target as Element).closest<HTMLAnchorElement>('a:not(.skip)');
      if (link?.origin !== location.origin || link.pathname !== location.pathname || link.hash !== location.hash)
        return;
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const section = document.getElementById(link.hash.slice(1));
      if (section) section.scrollIntoView();
      else scrollTo({ top: 0 });
    };
    // Нажатие гасит разгон, как палец на телефоне: иначе ссылка уезжает из-под курсора, а раздел проскакивает.
    // Кнопка «Назад» возвращает на прежнее место, и разгон не должен увести с него
    const stop = () => lenis?.reset();
    addEventListener('click', jump, true);
    addEventListener('pointerdown', stop);
    addEventListener('popstate', stop);

    if (matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
      import('lenis').then(({ default: Lenis }) => {
        // Поля со своей прокруткой крутятся сами
        if (!gone) lenis = new Lenis({ autoRaf: true, allowNestedScroll: true });
      });
    }

    return () => {
      gone = true;
      removeEventListener('click', jump, true);
      removeEventListener('pointerdown', stop);
      removeEventListener('popstate', stop);
      lenis?.destroy();
    };
  }, [pathname]);

  return null;
}
