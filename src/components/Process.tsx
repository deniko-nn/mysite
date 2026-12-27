import type { Pair } from '@/services';
import { typo } from '@/site';
import ScrollStack, { ScrollStackItem } from './react-bits/ScrollStack';

const steps: Pair[] = [
  [
    'Разговор',
    'Вы рассказываете, чем занимаетесь и чего ждёте от сайта или рекламы. Мы задаём вопросы и прямо говорим, если услуга вам пока не нужна.'
  ],
  ['План и цена', 'Присылаем список работ, срок и стоимость. Начинаем, когда вы это подтвердили.'],
  [
    'Работа',
    'Показываем промежуточный результат: черновик страниц, макет, первые объявления. Замечания вносим по ходу, а не в самом конце.'
  ],
  ['Запуск', 'Публикуем сайт или включаем рекламу. Проверяем формы, счётчики и вид на телефоне.'],
  ['После запуска', 'Передаём доступы и инструкцию. Если нужно, остаёмся на поддержке, SEO или ведении рекламы.']
];

export default function Process() {
  return (
    <section id="kak-rabotaem" className="wrap block">
      <h2>{typo('Как мы работаем')}</h2>
      <ScrollStack
        className="process"
        useWindowScroll
        smoothScroll={false}
        holdDistance={0}
        itemScale={0.03}
        dimAmount={0.35}
      >
        {steps.map(([title, text], index) => (
          <ScrollStackItem key={title}>
            <h3>{title}</h3>
            <p>{typo(text)}</p>
            <b aria-hidden="true">{index + 1}</b>
          </ScrollStackItem>
        ))}
      </ScrollStack>
    </section>
  );
}
