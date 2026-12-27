'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import { maskPhone, phonePattern } from '@/phone';
import { services } from '@/services';
import { site, telegramLink, typo, whatsappLink } from '@/site';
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

const DETAILS_LIMIT = 2000;

type Preset = { needs?: string[]; details?: string };

function Phone({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const [refused, setRefused] = useState(false);

  const type = (event: React.ChangeEvent<HTMLInputElement>) => {
    const input = event.target;
    const next = maskPhone(input.value, value) ?? value;
    // Маска двигает скобки и чёрточки, а курсор должен остаться после той же цифры
    let after = input.value.slice(input.selectionEnd!).replace(/\D/g, '').length;
    let caret = next.length;
    while (after && caret) if (/\d/.test(next[--caret])) after--;
    setRefused(maskPhone(input.value, value) === undefined);
    input.value = next;
    input.setSelectionRange(caret, caret);
    onChange(next);
  };

  return (
    <label className="field" data-refused={refused || undefined}>
      Телефон
      <input
        type="tel"
        required
        autoComplete="tel"
        placeholder="+7 (___) ___-__-__"
        pattern={phonePattern}
        value={value}
        onChange={type}
        onBlur={() => setRefused(false)}
      />
      <span className="lead-form__error">
        {typo(
          'Проверьте номер: код Казахстана или России и всего десять цифр после +7. Если номер другой страны, напишите мне в WhatsApp.'
        )}
      </span>
    </label>
  );
}

// Услуга, выбранная на одной странице, остаётся отмеченной в формах на остальных
let chosen: string[] = [];

function Fields({ needs: presetNeeds = chosen, details: presetDetails = '' }: Preset) {
  const [needs, setNeeds] = useState(presetNeeds);
  const [details, setDetails] = useState(presetDetails);
  const [address, setAddress] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [status, setStatus] = useState<'sending' | 'sent' | 'failed'>('sending');
  // Подсказки появляются, когда с ошибкой попробовали пойти дальше
  const [strict, setStrict] = useState(false);
  useEffect(() => {
    chosen = needs;
  }, [needs]);

  const message = [
    `Здравствуйте! Меня зовут ${name.trim()}.`,
    `Телефон: ${phone.replace(/[^\d+]/g, '')}`,
    `Нужно: ${needs.join(', ')}.`,
    address.trim() && `Сайт: ${address.trim()}`,
    details.trim(),
    'Согласие на обработку персональных данных даю.'
  ]
    .filter(Boolean)
    .join('\n');

  const send = async () => {
    setStatus('sending');
    const sent = await fetch(site.leadUrl, { method: 'POST', body: message, signal: AbortSignal.timeout(15_000) }).then(
      answer => answer.ok,
      () => false
    );
    setStatus(sent ? 'sent' : 'failed');
  };

  // Поле с ошибкой не пускает дальше ни по кнопке, ни по номеру шага
  const check = (event: React.MouseEvent) => {
    if (!(event.target as Element).closest('.stepper__button--next, [data-status="upcoming"]')) return;
    const wrong = event.currentTarget.querySelector<HTMLElement>(
      '.stepper__pane:last-child :is(input, textarea):invalid'
    );
    setStrict(!!wrong);
    if (!wrong) return;
    event.preventDefault();
    event.stopPropagation();
    wrong.focus();
  };

  return (
    <Stepper
      className="lead-form"
      width="100%"
      radius={0}
      accentColor="#5A3DFF"
      style={look}
      linear
      data-strict={strict || undefined}
      onClickCapture={check}
      backButtonText="Назад"
      nextButtonText="Дальше"
      completeButtonText="Отправить заявку"
      onFinalStepCompleted={send}
      completedContent={
        <div className="lead-form__step">
          {status === 'sending' && <p>Отправляю…</p>}
          {status === 'sent' && (
            <p>
              <b>Заявка отправлена.</b> {typo('Напишу или позвоню:')} {phone.replaceAll(' ', '\u00a0')}
            </p>
          )}
          {status === 'failed' && (
            <>
              <p>
                <b>Заявка не ушла.</b>{' '}
                {typo('Попробуйте ещё раз или отправьте её через мессенджер, текст уже будет в чате:')}{' '}
                <a href={whatsappLink(message)} target="_blank" rel="noopener">
                  WhatsApp
                </a>
                ,{' '}
                <a href={telegramLink(message)} target="_blank" rel="noopener">
                  Telegram
                </a>
              </p>
              <p>
                <button type="button" className="button" onClick={send}>
                  Попробовать ещё раз
                </button>
              </p>
            </>
          )}
        </div>
      }
    >
      <Step title="Что нужно">
        <fieldset className="lead-form__step chips">
          <legend>
            Что нужно сделать?
            <span className="lead-form__error">
              {typo('Отметьте хотя бы один пункт. Сомневаетесь? Есть «Не знаю, посоветуйте».')}
            </span>
          </legend>
          {choices.map((choice, index) => (
            <label key={choice}>
              <input
                type="checkbox"
                required={!index && !needs.length}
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
            Расскажите о задаче (по желанию)
            <textarea
              rows={4}
              maxLength={DETAILS_LIMIT}
              value={details}
              onChange={event => setDetails(event.target.value)}
            />
            {details.length >= DETAILS_LIMIT && (
              <span>{typo(`Поместилось ${DETAILS_LIMIT} знаков. Остальное обсудим в переписке.`)}</span>
            )}
          </label>
          <label className="field">
            Адрес сайта, если он есть
            <input
              inputMode="url"
              autoComplete="url"
              maxLength={200}
              pattern="\s*\S+\.\S{2,}\s*"
              value={address}
              onChange={event => setAddress(event.target.value)}
            />
            <span className="lead-form__error">{typo('Напишите адрес в виде site.kz или оставьте поле пустым.')}</span>
          </label>
        </div>
      </Step>
      <Step title="Связь">
        <div className="lead-form__step">
          <label className="field">
            Как к вам обращаться
            <input
              required
              autoComplete="name"
              maxLength={60}
              pattern=".*\p{L}{2}.*"
              value={name}
              onChange={event => setName(event.target.value)}
            />
            <span className="lead-form__error">{typo('Напишите имя, хотя бы две буквы.')}</span>
          </label>
          <Phone value={phone} onChange={setPhone} />
          <label className="consent">
            <input type="checkbox" required checked={agreed} onChange={event => setAgreed(event.target.checked)} />
            <span>
              Даю{' '}
              <Link href="/soglasie-na-obrabotku-dannyh/" target="_blank">
                согласие на обработку персональных данных
              </Link>{' '}
              {typo('на условиях')}{' '}
              <Link href="/politika-konfidentsialnosti/" target="_blank">
                политики конфиденциальности
              </Link>
              <span className="lead-form__error">
                {typo('Поставьте галочку: без согласия я не могу принять заявку.')}
              </span>
            </span>
          </label>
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
  if (query)
    return (
      <Fields
        // Показаться по запросу можно в рекламе и в поиске
        needs={[...new Set([...chosen, 'Контекстная реклама', 'SEO-продвижение'])]}
        details={`Хочу, чтобы меня находили по запросу «${query}».`}
      />
    );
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
