'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { site } from '@/site';
import Logo from './Logo';
import PillNav from './react-bits/PillNav';

const items = [
  { label: 'Услуги', href: '/uslugi/' },
  { label: 'Кейсы', href: '/keysy/' },
  { label: 'Как я работаю', href: '/#kak-ya-rabotayu' },
  { label: 'Вопросы', href: '/#voprosy' },
  { label: 'Контакты', href: '/kontakty/' }
];

export default function Header() {
  const path = usePathname();
  const active = items.find(item => path.startsWith(item.href.slice(0, -1)));
  return (
    <header className="header">
      <div className="header__nav">
        <PillNav
          logo={<Logo />}
          logoAlt={`${site.name}, на главную`}
          logoHref="/"
          items={items}
          activeHref={active?.href ?? ''}
          linkComponent={Link}
          size="lg"
          surface="solid"
          itemStyle="plain"
          barColor="#05030D"
          textColor="#ffffff"
          highlightColor="#5A3DFF"
          intro={false}
          ariaLabel="Разделы сайта"
          style={
            {
              '--pn-dot': '#39FF14',
              '--pn-ring': '#39FF14',
              '--pn-edge': '#5A3DFF',
              '--pn-rim': 'transparent',
              '--pn-shadow': 'none'
            } as React.CSSProperties
          }
        />
      </div>
      <Link className="button header__cta" href="/kontakty/">
        Обсудить проект
      </Link>
    </header>
  );
}
