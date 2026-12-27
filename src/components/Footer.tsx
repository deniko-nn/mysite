import Link from 'next/link';
import { servicePath, services } from '@/services';
import { site, telLink, whatsappLink } from '@/site';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="footer violet">
      <div className="wrap footer__grid">
        <nav aria-label="Услуги">
          <h2>Услуги</h2>
          <ul>
            {services.map(({ slug, name }) => (
              <li key={slug}>
                <Link href={servicePath(slug)}>{name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Разделы">
          <h2>Разделы</h2>
          <ul>
            <li>
              <Link href="/">Главная</Link>
            </li>
            <li>
              <Link href="/uslugi/">Все услуги</Link>
            </li>
            <li>
              <Link href="/#kak-ya-rabotayu">Как я работаю</Link>
            </li>
            <li>
              <Link href="/kontakty/">Контакты</Link>
            </li>
          </ul>
        </nav>
        <address>
          <h2>Связаться</h2>
          <ul>
            <li>
              <a href={telLink}>{site.phone}</a>
            </li>
            <li>
              <a href={whatsappLink()}>WhatsApp</a>
            </li>
            <li>
              <a href={site.telegram}>Telegram</a>
            </li>
          </ul>
        </address>
      </div>
      <div className="wrap">
        <Logo orbit="#05030D" />
      </div>
      <p className="wrap footer__legal">
        © {new Date().getFullYear()} {site.name}
        <Link href="/politika-konfidentsialnosti/">Политика конфиденциальности</Link>
        <Link href="/soglasie-na-obrabotku-dannyh/">Согласие на обработку данных</Link>
      </p>
    </footer>
  );
}
