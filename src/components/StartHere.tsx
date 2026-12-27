import Link from 'next/link';
import { bySlug, servicePath } from '@/services';
import { typo } from '@/site';

const cases = [
  {
    when: 'Сайта ещё нет',
    then: 'Если нужно проверить идею или запуститься быстро, берите конструктор. Если впереди каталог, личный кабинет или связка с учётной системой, выгоднее сразу делать на коде.',
    slugs: ['sayty-na-konstruktorah', 'sayty-na-kode']
  },
  {
    when: 'Сайт есть, а заявок нет',
    then: 'Сначала смотрим, есть ли на сайте люди. Если их нет, включаем рекламу. Если они приходят и уходят, исправляем страницы и форму заявки.',
    slugs: ['kontekstnaya-reklama', 'pravki-na-sayte']
  },
  {
    when: 'Сайт не видно в поиске',
    then: 'Проверяем, видят ли его Яндекс и Google, собираем запросы и доводим страницы до них. Это небыстро, зато переходы из поиска бесплатные.',
    slugs: ['seo-prodvizhenie']
  },
  {
    when: 'Реклама обходится дорого',
    then: 'Смотрим, за какие запросы вы платите и куда ведут объявления. Обычно часть бюджета уходит на тех, кто искал совсем другое.',
    slugs: ['kontekstnaya-reklama', 'reklama-google']
  },
  {
    when: 'На сайте что-то сломалось',
    then: 'Пришлите адрес и опишите проблему своими словами. Найдём причину, исправим и расскажем, как не допустить этого снова.',
    slugs: ['pravki-na-sayte']
  }
];

export default function StartHere() {
  return (
    <section className="violet start">
      <div className="wrap">
        <h2>С чего начать</h2>
        <div className="start__cases">
          {cases.map(({ when, then, slugs }, index) => (
            <details key={when} name="start" open={index === 0}>
              <summary>
                <h3>{typo(when)}</h3>
              </summary>
              <div className="start__answer">
                <p>{typo(then)}</p>
                <p className="buttons">
                  {slugs.map(slug => (
                    <Link key={slug} className="button button--dark" href={servicePath(slug)}>
                      {bySlug(slug).name}
                    </Link>
                  ))}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
