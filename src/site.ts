import type { Metadata } from 'next';

// Адрес и контакты пока заглушки. Замените их до публикации, остальное подтянется само.
export const site = {
  name: 'Denvorko',
  // Без косой черты в конце. Если сайт лежит в папке, укажите её: https://имя.github.io/mysite
  url: 'https://example.com',
  // На этот номер открывается WhatsApp с готовым текстом заявки
  phone: '+7 (000) 000-00-00',
  email: 'hello@example.com',
  telegram: 'https://t.me/example',
  // Коды подтверждения из Google Search Console и Яндекс Вебмастера
  googleVerification: '',
  yandexVerification: ''
};

export const abs = (path: string) => site.url + path;

export const telLink = `tel:${site.phone.replace(/[^\d+]/g, '')}`;

export const whatsappLink = (text: string) =>
  `https://wa.me/${site.phone.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;

export const mailLink = (text: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent('Заявка с сайта')}&body=${encodeURIComponent(text)}`;

// Короткие предлоги и тире не отрываются от соседнего слова при переносе строки
export const typo = (text: string) =>
  text.replace(/(?<=^|[\s(«])([а-яё]{1,2}) /gi, '$1\u00a0').replace(/ —/g, '\u00a0—');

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
