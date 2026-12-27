import CaseCards from '@/components/CaseCards';
import Crumbs from '@/components/Crumbs';
import LeadSection from '@/components/LeadSection';
import Title from '@/components/Title';
import { pageMeta, typo } from '@/site';

export const metadata = pageMeta(
  '/keysy/',
  'Кейсы: разработка сайтов, интеграции, Google Ads',
  'Сайты Anto Motors, АвтоБит24 и «Лига Мастеров», доставка Яндекса в интернет-магазине, реклама в Google Ads. Задачи, решения, фотографии и цифры.'
);

export default function Cases() {
  return (
    <>
      <div className="wrap page-head">
        <Crumbs trail={[['Кейсы', '/keysy/']]} />
        <Title>Кейсы</Title>
        <p className="lead">
          {typo('Проекты по сайтам и рекламе: с чего всё началось, что было важно и какие из этого выводы.')}
        </p>
      </div>
      <div className="wrap block">
        <CaseCards as="h2" />
      </div>
      <LeadSection />
    </>
  );
}
