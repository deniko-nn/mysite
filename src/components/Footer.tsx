import Link from 'next/link';
import { servicePath, services } from '@/services';
import { site, telLink, typo, whatsappLink } from '@/site';
import FooterWaves from './FooterWaves';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__body">
        <address>
          <h2>{typo('Позвоните или напишите')}</h2>
          <a className="footer__phone" href={telLink}>
            {site.phone}
          </a>
          <p className="buttons footer__buttons">
            <a className="button" href={whatsappLink()}>
              WhatsApp
            </a>
            <a className="button" href={site.telegram}>
              Telegram
            </a>
          </p>
        </address>
        <nav aria-label="Услуги">
          <ul>
            {services.map(({ slug, name }) => (
              <li key={slug}>
                <Link href={servicePath(slug)}>{name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Разделы">
          <ul>
            <li>
              <Link href="/">Главная</Link>
            </li>
            <li>
              <Link href="/uslugi/">Все услуги</Link>
            </li>
            <li>
              <Link href="/keysy/">Кейсы</Link>
            </li>
            <li>
              <Link href="/#kak-ya-rabotayu">Как я работаю</Link>
            </li>
            <li>
              <Link href="/kontakty/">Контакты</Link>
            </li>
            <li>
              <Link href="/politika-konfidentsialnosti/">Политика конфиденциальности</Link>
            </li>
            <li>
              <Link href="/soglasie-na-obrabotku-dannyh/">Согласие на обработку данных</Link>
            </li>
            <li>
              <Link href="/politika-kuki/">Куки</Link>
            </li>
          </ul>
        </nav>
        <p className="footer__sign">
          <Logo />© {new Date().getFullYear()}
        </p>
      </div>
      <FooterWaves />
    </footer>
  );
}
