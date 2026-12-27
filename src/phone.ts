// Коды +7 по плану нумерации (libphonenumber, декабрь 2026): Казахстан 7xx, Россия 3xx, 4xx, 8xx и 9xx.
// 70x открыт целиком: из него операторы Казахстана берут новые коды
const code =
  '(?:7(?:0\\d|1[0-8]|2[1-9]|47|51|6[0-4]|7[15-8]|85)|9\\d\\d|3(?:0[12]|36|4[1-35-79]|5[1-3]|65|8[1-58]|9[0145])|4(?:01|1[1356]|2[13467]|7[1-5]|8[1-7]|9[1-689])|8(?:1[1-8]|2[01]|3[13-6]|4[0-8]|5[15-7]|6[0-35-79]|7[1-37-9]))';
const codes = Array.from({ length: 1000 }, (_, i) => String(i)).filter(i => RegExp(`^${code}$`).test(i));

// Семь одинаковых цифр подряд набирают, только чтобы форма пустила дальше
export const phonePattern = `\\+7 \\(${code}\\) (?!(\\d)\\1\\1-\\1\\1-\\1\\1)\\d{3}-\\d\\d-\\d\\d`;

/** Показывает набранное как +7 (705) 757-91-90. Если номера с такими цифрами не бывает, ничего не возвращает */
export function maskPhone(text: string, before = '') {
  // Вставленный номер ложится после уже набранного +7, поэтому читаем с последнего плюса
  const typed = text.slice(Math.max(text.lastIndexOf('+'), 0)).replace(/[^\d+]/g, '');
  if (typed === '+') return typed;
  let digits = typed.replace(/^\+7/, '');
  // Восьмёрку или код страны часто набирают, хотя +7 уже стоит
  if (/^(?:8[789]|849|77[0234])/.test(digits) || /^[78]\d{10}$/.test(digits)) digits = digits.slice(1);
  if (!/^\d{0,10}$/.test(digits) || (digits.length < 10 && /[\p{L}@]/u.test(text))) return;

  const erased = text.length < before.length;
  if (erased && !digits) return '';
  // Стирать можно и так, чтобы код на время стал невозможным: в конце номер проверит phonePattern
  if (!erased && !codes.some(code => code.startsWith(digits.slice(0, 3)))) return;
  const [a, b, c, d] = [digits.slice(0, 3), digits.slice(3, 6), digits.slice(6, 8), digits.slice(8)];
  return `+7 (${a}` + (b && `) ${b}`) + (c && `-${c}`) + (d && `-${d}`);
}
