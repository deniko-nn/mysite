import Link from 'next/link';
import CaseCards from '@/components/CaseCards';
import Faq from '@/components/Faq';
import LeadSection from '@/components/LeadSection';
import Process from '@/components/Process';
import SearchHero from '@/components/SearchHero';
import ServiceList from '@/components/ServiceList';
import StartHere from '@/components/StartHere';
import type { Pair } from '@/services';
import { pageMeta, typo } from '@/site';

export const metadata = pageMeta(
  '/',
  'Разработка сайтов, SEO и реклама в Яндексе и Google',
  'Делаю сайты на коде и на конструкторах, продвигаю их в поиске, настраиваю Яндекс Директ и Google Ads, вношу правки. Опишите задачу, пришлю план работ и цену.'
);

const faq: Pair[] = [
  [
    'Сколько стоит сайт?',
    'Цена зависит от числа страниц, дизайна и подключений. Опишите задачу в форме ниже: пришлю вопросы, а после них расчёт. Цену «от» не пишу, потому что она ничего не говорит о вашем проекте.'
  ],
  [
    'Можно заказать только одну услугу?',
    'Да. Сайт, SEO, реклама и правки не привязаны друг к другу. Если для результата не хватает чего-то ещё, скажу об этом и объясню почему.'
  ],
  [
    'Работаете с сайтами, которые делали другие?',
    'Да, и на коде, и на конструкторах. Сначала смотрю, как устроен сайт, и делаю резервную копию.'
  ],
  [
    'Кому принадлежат сайт и рекламные кабинеты?',
    'Вам. Домен, хостинг и кабинеты оформляются на вас, доступы остаются у вас и после окончания работ.'
  ],
  [
    'Как понять, что вложения окупаются?',
    'По заявкам. До начала работ настраиваю счётчики, чтобы было видно, откуда пришёл человек и во сколько обошлась его заявка.'
  ],
  [
    'Вы пользуетесь ИИ в работе?',
    'Да. С ним я быстрее пишу код и черновики текстов, ищу ошибки и разбираю данные. Решения остаются за мной: всё, что сделал ИИ, я проверяю и отвечаю за результат.'
  ],
  [
    'Что подготовить перед началом?',
    'Ничего обязательного. Помогут адрес нынешнего сайта, примеры, которые вам нравятся, и пара слов о том, кто ваши клиенты.'
  ]
];

export default function Home() {
  return (
    <>
      <SearchHero />
      <section className="block">
        <h2 className="wrap">{typo('Шесть услуг, каждую можно взять отдельно')}</h2>
        <ServiceList />
      </section>
      <StartHere />
      <section className="wrap block">
        <h2>Кейсы</h2>
        <CaseCards slugs={['avtobit24', 'antomotors']} />
        <p>
          <Link className="button button--big" href="/keysy/">
            Все кейсы
          </Link>
        </p>
      </section>
      <Process />
      <Faq id="voprosy" items={faq} />
      <LeadSection />
    </>
  );
}
