import { useSyncExternalStore } from 'react';

// Живой фон рисует видеокарта. Без неё он занял бы процессор и подвесил страницу, поэтому там остаётся картинка.
const hasGpu = () => {
  const gl = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true });
  if (!gl) return false;
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  const name = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  return !/swiftshader|llvmpipe|software|basic render/i.test(name);
};

// Ответ один на все фоны: на следующей странице они появляются без ожидания
let art: 'live' | 'still' | undefined;
const watchers = new Set<() => void>();

export const choose = (next: 'live' | 'still') => {
  art = next;
  watchers.forEach(update => update());
};

const start = () => {
  // Сначала первая отрисовка, чтобы не задержать заголовок
  requestAnimationFrame(() => setTimeout(() => art ?? choose(hasGpu() ? 'live' : 'still')));
  // Видеокарта может отказать и на открытой странице. Сбойный canvas Chrome стирает до белого вместе с текстом
  // над ним, поэтому до конца визита остаются картинки
  ['webglcontextlost', 'webglcontextcreationerror'].forEach(type =>
    addEventListener(type, () => choose('still'), true)
  );
};

const subscribe = (update: () => void) => {
  if (!watchers.size && !art) start();
  watchers.add(update);
  return () => {
    watchers.delete(update);
  };
};

export const useArt = () =>
  useSyncExternalStore(
    subscribe,
    () => art,
    () => undefined
  );
