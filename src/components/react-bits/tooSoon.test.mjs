import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import test from 'node:test';

// Вместо переключателя фонов подставлен свой: он запоминает, что защита сработала
registerHooks({
  resolve: (name, context, next) =>
    name === '../useArt'
      ? { url: 'data:text/javascript,export const choose = art => { globalThis.art = art }', shortCircuit: true }
      : next(name, context)
});

const relief = 9;
let runs = 0;

// Экран зовёт фон каждые step мс, в конце каждой секунды страница замирает на hitch мс. Возвращает число кадров в секунду
const play = async (step, { hitch = 0, pause } = {}) => {
  // Свежий модуль: счёт кадров начинается с нуля
  const { tooSoon } = await import(`./tooSoon.ts?${runs++}`);
  globalThis.art = 'live';
  let last = 0;
  let drawn = 0;
  for (let now = 1000, second = 1; second <= 12; now += step) {
    if (now > 1000 + second * 1000) {
      second++;
      now += hitch;
    }
    if (tooSoon(now, last, pause)) continue;
    last = now;
    drawn++;
  }
  return Math.round(drawn / 12);
};

test('на любом экране фон рисуется примерно 30 раз в секунду и остаётся живым', async () => {
  for (const hertz of [30, 50, 60, 75, 90, 120, 144, 165, 240]) {
    const fps = await play(1000 / hertz);
    assert.ok(fps >= 25 && fps <= 38, `${hertz} Гц: ${fps}`);
    assert.equal(art, 'live', `${hertz} Гц`);
  }
});

test('рельеф рисуется в каждом кадре до 100 Гц, на быстрых экранах от 60 до 100 раз в секунду', async () => {
  for (const hertz of [30, 60, 75, 90, 100, 120, 144, 165, 180, 240, 360]) {
    const fps = await play(1000 / hertz, { pause: relief });
    assert.ok(fps >= (hertz > 100 ? 60 : hertz) - 1 && fps <= 101, `${hertz} Гц: ${fps}`);
    assert.equal(art, 'live', `${hertz} Гц`);
  }
});

test('заминки при загрузке картинками не заканчиваются', async () => {
  for (const pause of [undefined, relief]) {
    await play(1000 / 60, { hitch: 300, pause });
    assert.equal(art, 'live');
  }
});

test('если видеокарта не тянет и 20 кадров, остаются картинки', async () => {
  for (const pause of [undefined, relief]) {
    await play(1000 / 15, { pause });
    assert.equal(art, 'still');
  }
});
