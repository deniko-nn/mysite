import { typo } from '@/site';
import ScrollStack, { ScrollStackItem } from './react-bits/ScrollStack';

// Шаг, пояснение и рисунок на карточке
const steps = [
  [
    'Разговор',
    'Вы рассказываете, чем занимаетесь и чего ждёте от сайта или рекламы. Я задаю вопросы и прямо говорю, если услуга вам пока не нужна.',
    'talk'
  ],
  ['План и цена', 'Присылаю список работ, срок и стоимость. Начинаю, когда вы это подтвердили.', 'plan'],
  [
    'Работа',
    'Показываю черновики страниц, макет, первые объявления. Замечания вношу по ходу. Рутину отдаю ИИ и проверяю всё, что он сделал.',
    'work'
  ],
  ['Запуск', 'Публикую сайт или включаю рекламу. Проверяю формы, счётчики и вид на телефоне.', 'launch'],
  [
    'После запуска',
    'Передаю доступы и инструкцию. Если нужно, остаюсь на поддержке, SEO или ведении рекламы.',
    'growth'
  ]
];

export default function Process() {
  return (
    <section id="kak-ya-rabotayu" className="wrap block">
      <h2>{typo('Как я работаю')}</h2>
      <ScrollStack
        className="process"
        useWindowScroll
        smoothScroll={false}
        holdDistance={0}
        itemScale={0.03}
        dimAmount={0.35}
      >
        {steps.map(([title, text, motif], index) => (
          <ScrollStackItem key={title} itemClassName={motif}>
            <h3>{title}</h3>
            <p>{typo(text)}</p>
            <b aria-hidden="true">{index + 1}</b>
          </ScrollStackItem>
        ))}
      </ScrollStack>
    </section>
  );
}
