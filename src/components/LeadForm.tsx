'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import { services } from '@/services';
import { telegramLink, typo, whatsappLink } from '@/site';
import Stepper, { Step } from './react-bits/Stepper';

const choices = [...services.map(({ name }) => name), 'Не знаю, посоветуйте'];

// Серая тема компонента в цветах сайта
const look = {
  '--stepper-frame': 'transparent',
  '--stepper-frame-edge': '#5A3DFF',
  '--stepper-frame-highlight': 'transparent',
  '--stepper-frame-shadow': 'none',
  '--stepper-tile': '#5A3DFF',
  '--stepper-tile-edge': 'transparent',
  '--stepper-tile-highlight': 'transparent',
  '--stepper-tile-shadow': 'none',
  '--stepper-well': 'transparent',
  '--stepper-ink': '#fff',
  '--stepper-muted': '#fff',
  '--stepper-faint': '#fff'
} as React.CSSProperties;

type Preset = { needs?: string[]; details?: string };

// Услуга, выбранная на одной странице, остаётся отмеченной в формах на остальных
let chosen: string[] = [];

function Fields({ needs: presetNeeds = chosen, details: presetDetails = '' }: Preset) {
  const [needs, setNeeds] = useState(presetNeeds);
  const [details, setDetails] = useState(presetDetails);
  const [address, setAddress] = useState('');
  const [name, setName] = useState('');
  useEffect(() => {
    chosen = needs;
  }, [needs]);

  const message = [
    name.trim() ? `Здравствуйте! Меня зовут ${name.trim()}.` : 'Здравствуйте!',
    needs.length > 0 && `Нужно: ${needs.join(', ')}.`,
    address.trim() && `Сайт: ${address.trim()}`,
    details.trim()
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <Stepper
      className="lead-form"
      width="100%"
      radius={0}
      accentColor="#5A3DFF"
      style={look}
      backButtonText="Назад"
      nextButtonText="Дальше"
      completeButtonText="Открыть WhatsApp"
      onFinalStepCompleted={() => window.open(whatsappLink(message), '_blank', 'noopener')}
      completedContent={
        <div className="lead-form__step">
          <p>
            <b>{typo('Заявка ждёт в WhatsApp.')}</b> {typo('Нажмите там «Отправить»: без этого я её не получу.')}
          </p>
          <p className="buttons">
            <a className="button" href={whatsappLink(message)} target="_blank" rel="noopener">
              Открыть ещё раз
            </a>
            <a href={telegramLink(message)} target="_blank" rel="noopener">
              Отправить в Telegram
            </a>
          </p>
        </div>
      }
    >
      <Step title="Что нужно">
        <fieldset className="lead-form__step chips">
          <legend>Что нужно сделать?</legend>
          {choices.map(choice => (
            <label key={choice}>
              <input
                type="checkbox"
                checked={needs.includes(choice)}
                onChange={() =>
                  setNeeds(needs.includes(choice) ? needs.filter(need => need !== choice) : [...needs, choice])
                }
              />
              <span>{choice}</span>
            </label>
          ))}
        </fieldset>
      </Step>
      <Step title="Подробности">
        <div className="lead-form__step">
          <label className="field">
            Расскажите о задаче
            <textarea rows={4} value={details} onChange={event => setDetails(event.target.value)} />
          </label>
          <label className="field">
            Адрес сайта, если он есть
            <input
              inputMode="url"
              autoComplete="url"
              value={address}
              onChange={event => setAddress(event.target.value)}
            />
          </label>
          <label className="field">
            Как к вам обращаться
            <input autoComplete="name" value={name} onChange={event => setName(event.target.value)} />
          </label>
        </div>
      </Step>
      <Step title="Проверка">
        <div className="lead-form__step">
          <p>Такое сообщение я получу:</p>
          <blockquote>{message}</blockquote>
          <p>
            {typo('В WhatsApp текст уже будет в чате, останется отправить. Удобнее Telegram?')}{' '}
            <a href={telegramLink(message)} target="_blank" rel="noopener">
              Отправить туда
            </a>
          </p>
        </div>
      </Step>
    </Stepper>
  );
}

// Запрос с главной (?q=) и список правок (?p=) приходят в адресе страницы
function FieldsFromAddress(preset: Preset) {
  const params = useSearchParams();
  const query = params.get('q')?.trim();
  const edits = params.getAll('p');
  if (query) return <Fields {...preset} details={`Хочу, чтобы меня находили по запросу «${query}».`} />;
  if (edits.length) return <Fields needs={['Правки на сайте']} details={edits.join('\n')} />;
  return <Fields {...preset} />;
}

export default function LeadForm(preset: Preset) {
  return (
    <Suspense fallback={<Fields {...preset} />}>
      <FieldsFromAddress {...preset} />
    </Suspense>
  );
}
