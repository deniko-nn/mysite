import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import test from 'node:test';

// Вместо переключателя фонов подставлен свой: он запоминает, что страховка сработала
registerHooks({
  resolve: (name, context, next) =>
    name === '../useArt'
      ? { url: 'data:text/javascript,export const choose = art => { globalThis.art = art }', shortCircuit: true }
      : next(name, context)
});
const { tooSoon } = await import('./tooSoon.ts');

// Экран зовёт фон каждые step мс, в конце каждой секунды страница замирает на pause мс. Возвращает число кадров в секунду
const play = (step, seconds, pause = 0) => {
  globalThis.art = 'live';
  let last = 0;
  let drawn = 0;
  for (let now = 1000, second = 1; second <= seconds; now += step) {
    if (now > 1000 + second * 1000) {
      second++;
      now += pause;
    }
    if (tooSoon(now, last)) continue;
    last = now;
    drawn++;
  }
  return Math.round(drawn / seconds);
};

test('на любом экране фон рисуется примерно 30 раз в секунду и остаётся живым', () => {
  for (const hertz of [30, 50, 60, 75, 90, 120, 144, 165, 240]) {
    const fps = play(1000 / hertz, 12);
    assert.ok(fps >= 25 && fps <= 38, `${hertz} Гц: ${fps}`);
    assert.equal(art, 'live', `${hertz} Гц`);
  }
});

test('заминки при загрузке картинками не заканчиваются', () => {
  play(1000 / 60, 12, 300);
  assert.equal(art, 'live');
});

test('если видеокарта не тянет и 20 кадров, остаются картинки', () => {
  play(1000 / 15, 6);
  assert.equal(art, 'still');
});
