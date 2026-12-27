import { cookie } from '@/site';
import { mark } from './Logo';
import './Preloader.css';

// Работает до загрузки остальных скриптов. Заставку видит тот, у кого ещё нет куки, то есть только при первом заходе.
// Она уходит, когда комета долетела, пришли шрифты и готов фон первого экрана, но не позже чем через 4 секунды
const script = `(function (d, root, start) {
  if (d.cookie.indexOf('${cookie.name}=') > -1 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  d.cookie = '${cookie.name}=1${cookie.options}';
  if (d.cookie.indexOf('${cookie.name}=') < 0) return;
  root.dataset.intro = 'on';
  var landed;
  d.addEventListener('animationend', function (event) { landed = landed || event.animationName === 'comet-fly'; });
  var timer = setInterval(function () {
    var ready = landed && d.readyState === 'complete' && d.fonts.status === 'loaded' && d.querySelector('main canvas') &&
      !d.querySelector('main .still:not(.ready)') && ![].some.call(d.querySelectorAll('main [class$=__art]'), function (art) { return !art.querySelector('canvas'); });
    if (!ready && performance.now() - start < 4000) return;
    clearInterval(timer);
    root.dataset.intro = 'off';
    setTimeout(function () { delete root.dataset.intro; }, 500);
  }, 50);
})(document, document.documentElement, performance.now())`;

// Комета влетает слева сверху, проходит сквозь букву D и становится звездой логотипа
export default function Preloader() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <div className="intro" aria-hidden="true">
        <div className="intro__mark">
          <svg className="intro__dim" viewBox="0 0 500 512">
            <path d={mark.letter} />
          </svg>
          <div className="intro__wipe">
            <div className="intro__lit">
              <svg viewBox="0 0 500 512">
                <path d={mark.letter} />
                <path fill="#5A3DFF" d={mark.orbit} />
              </svg>
            </div>
          </div>
          <div className="intro__comet">
            <div className="intro__turn">
              <div className="intro__tail" />
            </div>
            <svg className="intro__star" viewBox="454 46 64 92">
              <path d={mark.star} />
            </svg>
          </div>
        </div>
      </div>
    </>
  );
}
