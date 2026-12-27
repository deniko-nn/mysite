'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { cookie, typo } from '@/site';

// shortcut: только согласие. Появятся счётчик или реклама, понадобится и кнопка отказа, а до неё они не должны запускаться
export default function CookieNotice() {
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(!document.cookie.includes(`${cookie.name}=ok`)), []);

  if (!open) return null;
  return (
    <section className="kuki" aria-label="Куки">
      <p>
        {typo('Этот сайт использует куки. Пока одну: она помнит, что вы здесь уже были.')}{' '}
        <Link href="/politika-kuki/">Подробнее</Link>
      </p>
      <button
        className="button"
        onClick={() => {
          document.cookie = `${cookie.name}=ok${cookie.options}`;
          setOpen(false);
        }}
      >
        Принимаю
      </button>
    </section>
  );
}
