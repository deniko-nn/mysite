import type { MetadataRoute } from 'next';
import { casePath, cases } from '@/cases';
import { servicePath, services } from '@/services';
import { abs } from '@/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '/',
    '/uslugi/',
    ...services.map(({ slug }) => servicePath(slug)),
    '/keysy/',
    ...cases.map(({ slug }) => casePath(slug)),
    '/kontakty/',
    '/politika-konfidentsialnosti/',
    '/politika-kuki/',
    '/soglasie-na-obrabotku-dannyh/'
  ].map(path => ({ url: abs(path) }));
}
