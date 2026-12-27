import { site, telLink, whatsappLink } from '@/site';

export default function ContactList() {
  return (
    <ul className="contacts">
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
  );
}
