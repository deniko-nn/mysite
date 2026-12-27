'use client';

import { lazy, Suspense } from 'react';
import Still from './Still';
import relief from './stills/relief.webp';
import { useArt } from './useArt';

const Topography = lazy(() => import('./react-bits/Topography'));

// Один рельеф на весь сайт: он не прерывается и при переходе между страницами
export default function Backdrop() {
  const art = useArt();

  return (
    <div className="backdrop" aria-hidden="true">
      <div>
        {art === 'live' && (
          <Suspense>
            <Topography
              color="#5A3DFF"
              glow={0.3}
              depthOfField={0}
              speed={0.15}
              intro={false}
              dpr={Math.min(window.devicePixelRatio, 1.5)}
            />
          </Suspense>
        )}
        {art === 'still' && <Still image={relief} />}
      </div>
    </div>
  );
}
