import { readFile } from 'node:fs/promises';
import { ImageResponse } from 'next/og';
import { cases } from '@/cases';
import Logo from '@/components/Logo';
import { services } from '@/services';
import { typo } from '@/site';

export const dynamic = 'force-static';

const titles: Record<string, string> = {
  'home.png': 'Разработка сайтов, которые находят в поиске',
  'uslugi.png': 'Сайты, SEO, реклама и правки',
  'keysy.png': 'Кейсы',
  'kontakty.png': 'Расскажите, что нужно сделать',
  'politika-konfidentsialnosti.png': 'Политика конфиден\u00adциальности',
  'politika-kuki.png': 'Куки на этом сайте',
  'soglasie-na-obrabotku-dannyh.png': 'Согласие на обработку данных',
  ...Object.fromEntries([...services, ...cases].map(({ slug, h1 }) => [`${slug}.png`, h1]))
};

export const generateStaticParams = () => Object.keys(titles).map(name => ({ name }));

// Картинки для ссылок в мессенджерах и соцсетях собираются вместе с сайтом
export async function GET(_: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const font = await readFile('src/app/og/Geologica-ExtraBold-Sharp.ttf');
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: '#05030D',
        color: '#fff'
      }}
    >
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          padding: '0 72px',
          fontSize: 104,
          lineHeight: 1,
          letterSpacing: '-0.045em'
        }}
      >
        {typo(titles[name])}
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          height: 148,
          padding: '0 72px',
          background: '#5A3DFF'
        }}
      >
        <Logo orbit="#05030D" width={418} height={100} />
      </div>
    </div>,
    { width: 1200, height: 630, fonts: [{ name: 'Geologica', data: font, weight: 800 }] }
  );
}
