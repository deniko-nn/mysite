import { typo } from '@/site';

const platforms = [
  ['Tilda', 'Лендинги, сайты услуг, страницы акций', 'Большой каталог и сложная логика даются ей тяжело'],
  ['WordPress', 'Блоги, сайты с множеством статей, магазины на WooCommerce', 'За обновлениями и защитой нужно следить'],
  ['Webflow', 'Сайты со сложным дизайном и анимацией', 'Редактор сложнее, чем у Tilda: к нему привыкают дольше'],
  ['Shopify', 'Интернет-магазины, особенно с продажами в разные страны', 'Многие функции живут в платных приложениях']
];

export default function Platforms() {
  return (
    <section className="block bench">
      <h2>{typo('Какой конструктор выбрать')}</h2>
      <table className="table">
        <thead>
          <tr>
            <th scope="col">Платформа</th>
            <th scope="col">Когда подходит</th>
            <th scope="col">Что учесть</th>
          </tr>
        </thead>
        <tbody>
          {platforms.map(([name, when, limit]) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              <td data-label="Когда подходит">{typo(when)}</td>
              <td data-label="Что учесть">{typo(limit)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
