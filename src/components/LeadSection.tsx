import { site, telLink, typo, whatsappLink } from '@/site';
import LeadForm from './LeadForm';

export default function LeadSection({ service, as: Heading = 'h2' }: { service?: string; as?: 'h1' | 'h2' }) {
  return (
    <section id="zayavka" className="wrap block split">
      <div>
        <Heading>{Heading === 'h1' ? 'Контакты' : typo('Расскажите о задаче')}</Heading>
        <p>{typo('Пишите как получится. В ответ пришлём вопросы, список работ и цену.')}</p>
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
      </div>
      <LeadForm needs={service ? [service] : undefined} />
    </section>
  );
}
