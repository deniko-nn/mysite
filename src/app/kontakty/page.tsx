import Crumbs from '@/components/Crumbs';
import LeadSection from '@/components/LeadSection';
import { pageMeta } from '@/site';

export const metadata = pageMeta(
  '/kontakty/',
  'Контакты: обсудить сайт, SEO или рекламу',
  'Телефон, почта, Telegram и WhatsApp. Опишите задачу в форме из трёх шагов: пришлём вопросы, список работ и цену.'
);

export default function Contacts() {
  return (
    <>
      <div className="wrap page-head">
        <Crumbs trail={[['Контакты', '/kontakty/']]} />
      </div>
      <LeadSection as="h1" />
    </>
  );
}
