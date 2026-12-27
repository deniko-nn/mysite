'use client';

import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import Still from './Still';
import waves from './stills/waves.webp';
import { useArt } from './useArt';

const SlicedWaves = lazy(() => import('./react-bits/SlicedWaves'));

export default function FooterWaves() {
  const art = useArt();
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  // Волна грузится заранее, когда до подвала осталось два экрана
  useEffect(() => {
    const observer = new IntersectionObserver(([{ isIntersecting }]) => isIntersecting && setNear(true), {
      rootMargin: '200%'
    });
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={box} className="footer__waves" aria-hidden="true">
      {near && art === 'live' && (
        <Suspense>
          <SlicedWaves
            color1="#5A3DFF"
            color2="#ffffff"
            color3="#39FF14"
            ribbons={2}
            ribbonHeight={0.19}
            spacing={40}
            perspective={0.7}
            blur={0.6}
            glow={0.3}
            brightness={1.1}
            position={0.84}
            spread={0.05}
            amplitude={0.08}
            speed={0.3}
            intro={false}
          />
        </Suspense>
      )}
      {near && art === 'still' && <Still image={waves} />}
    </div>
  );
}
