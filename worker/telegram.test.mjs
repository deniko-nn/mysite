import assert from 'node:assert/strict';
import { test } from 'node:test';
import worker from './telegram.mjs';

const env = { BOT_TOKEN: '1:test', CHAT_ID: '42' };
const post = async (t, body, telegram = 200, { headers, ...bindings } = {}) => {
  const { mock } = t.mock.method(globalThis, 'fetch', async () => new Response('{}', { status: telegram }));
  t.mock.method(console, 'error', () => {});
  const answer = await worker.fetch(new Request('https://worker.test', { method: 'POST', body, headers }), {
    ...env,
    ...bindings
  });
  return [answer, mock.calls];
};

test('заявка уходит в чат владельца без изменений', async t => {
  const [answer, calls] = await post(t, 'Нужен сайт <b>&"');
  assert.equal(answer.status, 204);
  assert.equal(answer.headers.get('Access-Control-Allow-Origin'), '*');
  assert.equal(calls[0].arguments[0], 'https://api.telegram.org/bot1:test/sendMessage');
  const { chat_id, text } = JSON.parse(calls[0].arguments[1].body);
  assert.deepEqual([chat_id, text], ['42', 'Заявка с сайта\n\nНужен сайт <b>&"']);
});

test('длинная заявка укладывается в предел Telegram', async t => {
  const [, calls] = await post(t, 'я'.repeat(9000));
  assert.equal(JSON.parse(calls[0].arguments[1].body).text.length, 4096);
});

test('сайт узнаёт, что Telegram отказал', async t => {
  assert.equal((await post(t, 'Заявка', 403))[0].status, 502);
});

test('пустая заявка в чат не уходит', async t => {
  const [answer, calls] = await post(t, ' \n ');
  assert.deepEqual([answer.status, calls.length], [400, 0]);
});

test('спам и огромные сообщения в чат не уходят', async t => {
  const LIMIT = { limit: async () => ({ success: false }) };
  const [spam, spamCalls] = await post(t, 'Спам', 200, { LIMIT });
  assert.deepEqual([spam.status, spamCalls.length], [429, 0]);
  const [huge, hugeCalls] = await post(t, 'я', 200, { headers: { 'Content-Length': '30000' } });
  assert.deepEqual([huge.status, hugeCalls.length], [413, 0]);
});

test('адрес в браузере ведёт по настройке', async t => {
  const open = async (env, updates) => {
    t.mock.method(globalThis, 'fetch', async () => Response.json(updates));
    return (await worker.fetch(new Request('https://worker.test'), env)).text();
  };
  const { BOT_TOKEN } = env;
  const message = { chat: { id: 42, first_name: 'Саша' } };
  assert.match(await open({}), /BOT_TOKEN/);
  assert.match(await open({ BOT_TOKEN }, { ok: false }), /не принял токен/);
  assert.match(await open({ BOT_TOKEN }, { ok: true, result: [] }), /Напишите своему боту/);
  assert.match(await open({ BOT_TOKEN }, { ok: true, result: [{ message }, { poll: {} }] }), /CHAT_ID: 42 \(Саша\)/);
  assert.equal(await open(env), 'Готов принимать заявки');
});
