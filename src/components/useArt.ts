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

let gpu: boolean | undefined;

export function useArt() {
  const [art, setArt] = useState<'live' | 'still'>();

  useEffect(() => {
    // Ждём первую отрисовку, чтобы не задержать заголовок
    const timer = setTimeout(() => setArt((gpu ??= hasGpu()) ? 'live' : 'still'), 400);
    return () => clearTimeout(timer);
  }, []);

  return art;
}
