import type { MetadataRoute } from 'next';
import { servicePath, services } from '@/services';
import { abs } from '@/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '/',
    '/uslugi/',
    ...services.map(({ slug }) => servicePath(slug)),
    '/kontakty/',
    '/politika-konfidentsialnosti/',
    '/soglasie-na-obrabotku-dannyh/'
  ].map(path => ({ url: abs(path) }));
}
