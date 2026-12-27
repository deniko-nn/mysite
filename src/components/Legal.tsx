import type { Pair } from '@/services';
import { typo } from '@/site';
import ContactList from './ContactList';
import Crumbs from './Crumbs';

type Props = { path: string; title: string; lead: string; sections: Pair[] };

// Политика и согласие. Меняете текст, поменяйте и дату внизу
export default function Legal({ path, title, lead, sections }: Props) {
  return (
    <>
      <div className="wrap page-head legal">
        <Crumbs trail={[[title, path]]} />
        <h1>{title}</h1>
        <p className="lead">{typo(lead)}</p>
      </div>
      <div className="wrap block">
        <div className="plate legal__text">
          {sections.map(([name, text]) => (
            <section key={name}>
              <h2>{typo(name)}</h2>
              <p>{typo(text)}</p>
            </section>
          ))}
          <section>
            <h2>Мои контакты</h2>
            <ContactList />
          </section>
          <p>{typo('Версия от 27 декабря 2026 года.')}</p>
        </div>
      </div>
    </>
  );
}
