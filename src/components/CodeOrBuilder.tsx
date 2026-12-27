import Link from 'next/link';
import { servicePath } from '@/services';
import { typo } from '@/site';

const rows = [
  ['Запуск', 'Дольше: дизайн и код делаются с нуля', 'Быстрее: страницы собираются из готовых блоков'],
  ['Деньги', 'Дороже на старте, без платы конструктору', 'Дешевле на старте, дальше тариф платформы'],
  ['Дизайн', 'Любой', 'В пределах блоков конструктора'],
  ['Интеграции', 'Любые, если у сервиса есть API', 'Те, что поддерживает платформа'],
  ['Скорость', 'Настраивается полностью', 'Зависит от платформы'],
  ['Правки', 'Через админку или через меня', 'Самостоятельно, прямо на странице'],
  ['Для чего', 'Каталог, личный кабинет, сложный расчёт', 'Лендинг, сайт услуг, проверка идеи']
];

export default function CodeOrBuilder() {
  return (
    <section id="kod-ili-konstruktor" className="wrap block">
      <h2>{typo('Код или конструктор')}</h2>
      <table className="table">
        <thead>
          <tr>
            <td />
            <th scope="col">
              <Link href={servicePath('sayty-na-kode')}>На коде</Link>
            </th>
            <th scope="col">
              <Link href={servicePath('sayty-na-konstruktorah')}>На конструкторе</Link>
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, code, builder]) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              <td data-label="На коде">{typo(code)}</td>
              <td data-label="На конструкторе">{typo(builder)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
