import { useEffect, useState } from 'react';

// Живой фон рисует видеокарта. Без неё он занял бы процессор и подвесил страницу, поэтому там остаётся картинка.
const hasGpu = () => {
  const gl = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true });
  if (!gl) return false;
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  const name = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  return !/swiftshader|llvmpipe|software|basic render/i.test(name);
};

// Видеокарта может отказать и на открытой странице
const failures = ['webglcontextlost', 'webglcontextcreationerror'];

let gpu: boolean | undefined;

export function useArt() {
  const [art, setArt] = useState<'live' | 'still'>();

  useEffect(() => {
    // Ждём первую отрисовку, чтобы не задержать заголовок
    const timer = setTimeout(() => setArt((gpu ??= hasGpu()) ? 'live' : 'still'), 400);
    // Сбойный canvas Chrome стирает до белого вместе с текстом над ним, поэтому до конца визита остаются картинки
    const fail = () => {
      gpu = false;
      setArt('still');
    };
    failures.forEach(type => addEventListener(type, fail, true));
    return () => {
      clearTimeout(timer);
      failures.forEach(type => removeEventListener(type, fail, true));
    };
  }, []);

  return art;
}
