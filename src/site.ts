import type { Metadata } from 'next';

// Адрес и контакты для всего сайта: страниц, карты сайта, микроразметки и заявок
export const site = {
  name: 'Denvorko',
  // Без косой черты в конце. Папка /mysite нужна, пока сайт живёт на github.io
  url: 'https://deniko-nn.github.io/mysite',
  // На этот номер открывается WhatsApp с готовым текстом заявки
  phone: '+7 (705) 757-91-90',
  telegram: 'https://t.me/denvorko',
  // Обработчик заявок в Cloudflare, его код лежит в worker/telegram.mjs
  leadUrl: 'https://denvorko-zayavki.astanavden.workers.dev',
  // Кто отвечает за данные посетителей. Для политики и согласия закон требует ФИО или название ИП и ИИН (БИН)
  owner: 'Вороненко Денис Игоревич',
  // Коды подтверждения из Google Search Console и Яндекс Вебмастера
  googleVerification: '',
  yandexVerification: ''
};

export const abs = (path: string) => site.url + path;

// Папка сайта на домене: нужна в адресах файлов из public
export const basePath = new URL(site.url).pathname.replace(/\/$/, '');

// Единственная куки сайта. «1»: человек здесь уже был, «ok»: нажал «Принимаю»
export const cookie = { name: 'denvorko', options: `; path=${basePath}/; max-age=31536000; samesite=lax; secure` };

export const telLink = `tel:${site.phone.replace(/[^\d+]/g, '')}`;

export const whatsappLink = (text = '') =>
  `https://wa.me/${site.phone.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;

export const telegramLink = (text: string) => `${site.telegram}?text=${encodeURIComponent(text)}`;

// Короткие предлоги и тире не отрываются от соседнего слова при переносе строки
export const typo = (text: string) =>
  text
    .replace(/(?<=^|[\s(«])([а-яё]{1,2}) /gi, '$1\u00a0')
    .replace(/ —/g, '\u00a0—')
    // «что-то» не рвётся на дефисе
    .replace(/-(?=то(?![а-яё]))/g, '-\u2060');

export const pageMeta = (path: string, title: string, description: string): Metadata => ({
  title: { absolute: `${title} — ${site.name}` },
  description,
  alternates: { canonical: abs(path) },
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    siteName: site.name,
    url: abs(path),
    title,
    description,
    images: [{ url: abs(`/og/${path.split('/').at(-2) || 'home'}.png`), width: 1200, height: 630, alt: title }]
  },
  twitter: { card: 'summary_large_image' }
});
