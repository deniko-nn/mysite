'use client';

import TextType from './react-bits/TextType';
import { useArt } from './useArt';

type Props = { phrases: string[]; onNext?: (index: number) => void };

// Фразы в строке поиска печатаются и сменяют друг друга. Кто отключил анимацию в системе, видит одну
export default function Typing({ phrases, onNext }: Props) {
  if (!useArt()) return null;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  return (
    <TextType
      className="search__sample"
      aria-hidden="true"
      data-nosnippet=""
      text={calm ? phrases[0] : phrases}
      loop={!calm}
      typingSpeed={55}
      deletingSpeed={24}
      pauseDuration={2600}
      cursorStyle="bar"
      cursorColor="#39FF14"
      onSentenceComplete={(_, index) => onNext?.((index + 1) % phrases.length)}
    />
  );
}
