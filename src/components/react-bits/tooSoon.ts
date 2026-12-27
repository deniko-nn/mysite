import { choose } from '../useArt';

let drawn = 0;
let spent = 0;

// Живым фонам хватает 30 кадров в секунду. На обычном экране это вдвое меньше работы для видеокарты, на игровом 144 Гц
// впятеро. Порог 26 мс, а не 33: на экране 75 Гц иначе осталось бы 25 кадров
export const tooSoon = (now: number, last: number, pause = 26) => {
  const gap = now - last;
  if (gap < pause) return true;
  if (last) {
    drawn++;
    // Одна долгая заминка не в счёт: её даёт загрузка, а не видеокарта
    spent += Math.min(gap, 500);
    if (spent > 3000) {
      // За три секунды не вышло и 20 кадров в секунду: видеокарта не тянет, дальше только картинки
      if (drawn < 60) choose('still');
      drawn = spent = 0;
    }
  }
  return false;
};
