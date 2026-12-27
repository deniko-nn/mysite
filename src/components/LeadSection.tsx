import { typo } from '@/site';
import ContactList from './ContactList';
import LeadForm from './LeadForm';

export default function LeadSection({ service, as: Heading = 'h2' }: { service?: string; as?: 'h1' | 'h2' }) {
  return (
    <section id="zayavka" className="wrap block split dee order">
      <div>
        <Heading>{Heading === 'h1' ? 'Контакты' : typo('Расскажите о задаче')}</Heading>
        <p>{typo('Пишите как получится. В ответ пришлю вопросы, список работ и цену.')}</p>
        <ContactList />
      </div>
      <LeadForm needs={service ? [service] : undefined} />
    </section>
  );
}
