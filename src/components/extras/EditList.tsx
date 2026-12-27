import Form from 'next/form';
import { typo } from '@/site';

const edits = [
  'Поменять тексты или цены',
  'Заменить фотографии',
  'Починить форму заявки',
  'Поправить вид на телефоне',
  'Добавить новый раздел',
  'Ускорить загрузку',
  'Исправить ошибку на странице',
  'Подключить CRM или оплату',
  'Обновить движок и плагины',
  'Настроить счётчики'
];

export default function EditList() {
  return (
    <section className="block bench split">
      <div>
        <h2>{typo('Отметьте, что нужно поправить')}</h2>
        <p>{typo('Список подставится в заявку, его можно будет дополнить своими словами.')}</p>
      </div>
      <Form action="/kontakty/">
        <fieldset className="chips">
          <legend className="sr-only">Что поправить</legend>
          {edits.map(edit => (
            <label key={edit}>
              <input type="checkbox" name="p" value={edit} />
              <span>{edit}</span>
            </label>
          ))}
        </fieldset>
        <button className="button">Перейти к заявке</button>
      </Form>
    </section>
  );
}
