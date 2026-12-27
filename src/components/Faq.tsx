import type { Pair } from '@/services';
import { typo } from '@/site';
import JsonLd from './JsonLd';

export default function Faq({ items, id }: { items: Pair[]; id?: string }) {
  return (
    <section id={id} className="wrap block split">
      <h2>Вопросы</h2>
      <div className="faq">
        {items.map(([question, answer]) => (
          <details key={question}>
            <summary>
              <h3>{typo(question)}</h3>
            </summary>
            <p>{typo(answer)}</p>
          </details>
        ))}
      </div>
      <JsonLd
        data={{
          '@type': 'FAQPage',
          mainEntity: items.map(([name, text]) => ({
            '@type': 'Question',
            name,
            acceptedAnswer: { '@type': 'Answer', text }
          }))
        }}
      />
    </section>
  );
}
