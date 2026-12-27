'use client';

import { lazy, Suspense } from 'react';
import type { StaticImageData } from 'next/image';
import code from './stills/sayty-na-kode.webp';
import builder from './stills/sayty-na-konstruktorah.webp';
import seo from './stills/seo-prodvizhenie.webp';
import yandex from './stills/kontekstnaya-reklama.webp';
import google from './stills/reklama-google.webp';
import edits from './stills/pravki-na-sayte.webp';
import { useArt } from './useArt';

const VIOLET = '#5A3DFF';
const WHITE = '#ffffff';
const DARK = '#05030D';

const LetterGlitch = lazy(() => import('./react-bits/LetterGlitch'));
const AcidSquares = lazy(() => import('./react-bits/AcidSquares'));
const Radar = lazy(() => import('./react-bits/Radar'));
const MagnetLines = lazy(() => import('./react-bits/MagnetLines'));
const Lightfall = lazy(() => import('./react-bits/Lightfall'));
const FaultyTerminal = lazy(() => import('./react-bits/FaultyTerminal'));

const effects: Record<string, React.ReactNode> = {
  'sayty-na-kode': (
    <LetterGlitch
      glitchColors={[VIOLET, VIOLET, WHITE]}
      baseColor={VIOLET}
      backgroundColor={DARK}
      baseOpacity={0.6}
      density={1}
      fontSize={18}
      characters="{}[]()<>/=;:+*&#01абвгде"
    />
  ),
  'sayty-na-konstruktorah': (
    <AcidSquares
      color={DARK}
      accentColor={VIOLET}
      secondaryColor={VIOLET}
      tileSize={1.4}
      tilt={0.4}
      gloss={0.5}
      grain={0}
    />
  ),
  'seo-prodvizhenie': <Radar color={VIOLET} backgroundColor={DARK} scale={1.1} trail={0.5} glow={1.4} />,
  'kontekstnaya-reklama': (
    <MagnetLines
      lineColor={VIOLET}
      accentColor={WHITE}
      spacing={34}
      lineHeight={20}
      lineWidth={3}
      radius={260}
      fade={0}
      idle
    />
  ),
  'reklama-google': (
    <Lightfall
      colors={[VIOLET, VIOLET, WHITE]}
      backgroundColor={VIOLET}
      streakCount={4}
      density={0.9}
      zoom={2.4}
      backgroundGlow={0.25}
    />
  ),
  'pravki-na-sayte': <FaultyTerminal tint={VIOLET} curvature={0.1} brightness={1.3} />
};

// Снимки тех же эффектов для устройств без видеокарты
const stills: Record<string, StaticImageData> = {
  'sayty-na-kode': code,
  'sayty-na-konstruktorah': builder,
  'seo-prodvizhenie': seo,
  'kontekstnaya-reklama': yandex,
  'reklama-google': google,
  'pravki-na-sayte': edits
};

export default function ServiceEffect({ slug }: { slug: string }) {
  const art = useArt();

  return (
    <div className="service-hero__art" aria-hidden="true">
      {art === 'live' && <Suspense>{effects[slug]}</Suspense>}
      {art === 'still' && (
        <img
          src={stills[slug].src}
          width={720}
          height={750}
          alt=""
          onLoad={event => event.currentTarget.classList.add('ready')}
        />
      )}
    </div>
  );
}
