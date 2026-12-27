// Проверяет собранный сайт (папка out) и останавливает сборку, если на страницах сломалось SEO.
import { existsSync, globSync, readFileSync } from 'node:fs';

const errors = [];
const all = (html, regex) => [...html.matchAll(regex)].map(match => match[1]);
const text = html =>
  html
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'");

// Адрес страницы → её HTML. Страница 404 в поиск не попадает, её проверяем отдельно.
const pages = Object.fromEntries(
  globSync('out/**/index.html')
    .map(file => file.replaceAll('\\', '/'))
    .filter(file => !/^out\/(404|_not-found)\//.test(file))
    .map(file => [file.slice('out'.length, -'index.html'.length), readFileSync(file, 'utf8')])
);
const home = new URL(all(pages['/'], /<link rel="canonical" href="([^"]+)"/g)[0]);
const base = home.pathname.replace(/\/$/, '');
const root = home.origin + base;
const sitemap = all(readFileSync('out/sitemap.xml', 'utf8'), /<loc>([^<]+)<\/loc>/g);
const seen = {};

for (const [path, html] of Object.entries(pages)) {
  const fail = message => errors.push(`${path} ${message}`);
  const titles = all(html, /<title>([^<]*)<\/title>/g);
  const descriptions = all(html, /<meta name="description" content="([^"]*)"/g);

  if (titles.length !== 1 || titles[0].length < 20) fail(`заголовков <title>: ${titles.length} (${titles})`);
  if (descriptions.length !== 1 || descriptions[0].length < 70) fail('нет описания или оно короче 70 знаков');
  for (const value of [...titles, ...descriptions]) {
    if (seen[value]) fail(`повторяет заголовок или описание страницы ${seen[value]}`);
    seen[value] = path;
  }

  const h1 = all(html, /<h1[^>]*>(.*?)<\/h1>/gs).map(text);
  if (h1.length !== 1 || !h1[0].trim()) fail(`должен быть один H1, найдено ${h1.length}`);
  if (all(html, /<link rel="canonical" href="([^"]+)"/g).join() !== root + path) fail('неверный canonical');
  if (/<meta name="robots" content="[^"]*noindex/.test(html)) fail('закрыта от поиска (noindex)');
  if (!sitemap.includes(root + path)) fail('нет в sitemap.xml');

  const picture = all(html, /<meta property="og:image" content="([^"]+)"/g)[0];
  if (!picture || !existsSync('out' + picture.slice(root.length))) fail(`нет картинки для ссылок: ${picture}`);

  const data = all(html, /<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs);
  if (!data.length) fail('нет микроразметки');
  for (const json of data) {
    try {
      JSON.parse(json);
    } catch (error) {
      fail(`микроразметка не читается: ${error.message}`);
    }
  }

  for (const href of new Set(all(html, /<a [^>]*href="([/#][^"]*)"/g))) {
    const { pathname, hash } = new URL(href, root + path);
    const target = pages[pathname.slice(base.length)];
    if (!target) fail(`ведёт на несуществующую страницу ${href}`);
    else if (hash && !target.includes(`id="${hash.slice(1)}"`)) fail(`ведёт на несуществующий блок ${href}`);
  }
}

for (const url of sitemap) if (!pages[url.slice(root.length)]) errors.push(`в sitemap.xml лишний адрес ${url}`);
if (!readFileSync('out/robots.txt', 'utf8').includes(`${root}/sitemap.xml`)) errors.push('в robots.txt нет sitemap');
if (!/<meta name="robots" content="noindex/.test(readFileSync('out/404.html', 'utf8')))
  errors.push('404 открыта для поиска');

if (errors.length) {
  console.error(`\nОшибки SEO:\n${errors.map(error => `  ${error}`).join('\n')}\n`);
  process.exit(1);
}
console.log(`\nSEO в порядке, страниц: ${Object.keys(pages).length}`);
if (/example|000-00-00/.test(root + text(pages['/kontakty/']))) {
  console.warn('Перед публикацией замените адрес сайта и контакты в src/site.ts\n');
}
