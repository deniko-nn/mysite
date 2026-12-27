'use client';

import { useEffect, useState } from 'react';
import { typo } from '@/site';
import VariableProximity from './react-bits/VariableProximity';

const REST = "'wght' 800, 'SHRP' 100";

// В HTML уходит цельный текст. На отдельные буквы заголовок делится только после движения мыши.
export default function Title({ children }: { children: string }) {
  const [alive, setAlive] = useState(false);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const wake = (event: PointerEvent) => event.pointerType === 'mouse' && setAlive(true);
    addEventListener('pointermove', wake, { passive: true });
    return () => removeEventListener('pointermove', wake);
  }, []);

  const text = typo(children);
  return (
    <h1>
      {alive ? (
        <VariableProximity
          label={text}
          fromFontVariationSettings={REST}
          toFontVariationSettings="'wght' 250, 'SHRP' 0"
          radius={220}
          falloff="gaussian"
        />
      ) : (
        text
      )}
    </h1>
  );
}
