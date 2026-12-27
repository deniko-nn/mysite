// Принимает заявку с сайта и пересылает её владельцу в Telegram.
// Токен бота лежит в секретах Cloudflare: из кода сайта его мог бы забрать любой посетитель.
// shortcut: от спама только предел в 10 заявок в минуту, если спам пойдёт, добавить Cloudflare Turnstile
const reply = status => new Response(null, { status, headers: { 'Access-Control-Allow-Origin': '*' } });

// Адрес, открытый в браузере, подсказывает следующий шаг настройки
const nextStep = async ({ BOT_TOKEN, CHAT_ID }) => {
  if (!BOT_TOKEN) return 'Добавьте секрет BOT_TOKEN';
  if (CHAT_ID) return 'Готов принимать заявки';
  const { ok, result } = await (await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/getUpdates`)).json();
  if (!ok) return 'Telegram не принял токен, проверьте секрет BOT_TOKEN';
  const chat = result.findLast(({ message }) => message)?.message.chat;
  if (!chat) return 'Напишите своему боту любое сообщение и обновите эту страницу';
  return `Добавьте секрет CHAT_ID: ${chat.id} (${chat.first_name ?? chat.title})`;
};

export default {
  async fetch(request, env) {
    if (request.method !== 'POST') return new Response(await nextStep(env));

    if (Number(request.headers.get('Content-Length')) > 20_000) return reply(413);
    // Предел общий для всех, поэтому адреса посетителей обработчику не нужны
    if (env.LIMIT && !(await env.LIMIT.limit({ key: 'all' })).success) return reply(429);

    const text = (await request.text()).trim();
    if (!text) return reply(400);

    const answer = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: env.CHAT_ID,
        // Длиннее 4096 знаков Telegram не принимает
        text: `Заявка с сайта\n\n${text}`.slice(0, 4096),
        link_preview_options: { is_disabled: true }
      })
    });
    if (!answer.ok) console.error(answer.status, await answer.text());
    return reply(answer.ok ? 204 : 502);
  }
};
