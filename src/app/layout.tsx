import type { Metadata, Viewport } from 'next';
import { Geologica } from 'next/font/google';
import Backdrop from '@/components/Backdrop';
import CookieNotice from '@/components/CookieNotice';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
import Preloader from '@/components/Preloader';
import SmoothScroll from '@/components/SmoothScroll';
import ClickSpark from '@/components/react-bits/ClickSpark';
import { abs, site } from '@/site';
import './globals.css';

const geologica = Geologica({ subsets: ['cyrillic', 'latin'], axes: ['SHRP'], variable: '--font', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  verification: { google: site.googleVerification || undefined, yandex: site.yandexVerification || undefined },
  formatDetection: { telephone: false }
};

export const viewport: Viewport = { themeColor: '#05030D', colorScheme: 'dark' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // Заставка ставит на html свою метку до запуска React
    <html lang="ru" className={geologica.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <Preloader />
        <JsonLd
          data={{
            '@graph': [
              {
                '@type': 'Organization',
                '@id': abs('/#company'),
                name: site.name,
                url: abs('/'),
                logo: abs('/apple-icon.png'),
                telephone: site.phone,
                sameAs: [site.telegram]
              },
              {
                '@type': 'WebSite',
                '@id': abs('/#site'),
                name: site.name,
                url: abs('/'),
                inLanguage: 'ru',
                publisher: { '@id': abs('/#company') }
              }
            ]
          }}
        />
        <a className="skip" href="#content">
          К содержанию
        </a>
        <CookieNotice />
        <SmoothScroll />
        <ClickSpark sparkColor="#39FF14">
          <Header />
          <main id="content">
            <Backdrop />
            {children}
          </main>
          <Footer />
        </ClickSpark>
      </body>
    </html>
  );
}
