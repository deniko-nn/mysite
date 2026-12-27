'use client';

import { lazy, Suspense, useEffect, useState } from 'react';
import Still from './Still';
import waves from './stills/waves.webp';
import { useArt } from './useArt';

const SlicedWaves = lazy(() => import('./react-bits/SlicedWaves'));

export default function FooterWaves() {
  const art = useArt();
  const [near, setNear] = useState(false);
  const [seen, setSeen] = useState(false);

  // Подвал на компьютере закреплён под страницей, поэтому виден ли он, показывает отметка в конце страницы.
  // Поле сверху нужно, чтобы отметка считалась и после прыжка сразу в самый низ, когда она уже ушла за верхний край
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([{ isIntersecting }]) => {
        setNear(isIntersecting);
        if (isIntersecting) setSeen(true);
      },
      { rootMargin: '200% 0px 0px' }
    );
    observer.observe(document.getElementById('footer-mark')!);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="footer__waves" aria-hidden="true">
      {seen && art === 'live' && (
        <Suspense>
          <SlicedWaves
            color1="#39FF14"
            color2="#ffffff"
            color3="#5A3DFF"
            ribbons={2}
            spacing={40}
            perspective={0.7}
            blur={0.6}
            glow={0.3}
            brightness={1.1}
            position={0.84}
            spread={0.05}
            amplitude={0.08}
            speed={0.3}
            mouseInteraction={near}
            paused={!near}
          />
        </Suspense>
      )}
      {seen && art === 'still' && <Still image={waves} />}
    </div>
  );
}
