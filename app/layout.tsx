import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import type { ReactNode } from 'react';
import './globals.css';

const META_PIXEL_ID = '28308808735445059';
const rawUtmifyPixelId = process.env.NEXT_PUBLIC_UTMIFY_PIXEL_ID?.trim() ?? '';
const UTMIFY_PIXEL_ID = /^[a-zA-Z0-9_-]+$/.test(rawUtmifyPixelId) ? rawUtmifyPixelId : '';

export const metadata: Metadata = {
  title: 'Mentoria Avançada de Oratória | LIDERA ANGOLA',
  description:
    'Programa híbrido de 40 horas para desenvolver clareza, confiança e presença em reuniões, apresentações e perante qualquer público, com Sandra Mateus, Adilson Camacho e convidados.',
};

export const viewport: Viewport = {
  themeColor: '#0b1a40',
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,500;0,6..96,600;0,6..96,700;1,6..96,500&family=Manrope:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
            alt=""
          />
        </noscript>

        {children}

        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');`}
        </Script>

        <Script
          id="utmify-utms"
          src="https://cdn.utmify.com.br/scripts/utms/latest.js"
          strategy="afterInteractive"
        />

        {UTMIFY_PIXEL_ID && (
          <Script id="utmify-pixel" strategy="afterInteractive">
            {`window.pixelId = ${JSON.stringify(UTMIFY_PIXEL_ID)};
var a = document.createElement("script");
a.setAttribute("async", "");
a.setAttribute("defer", "");
a.setAttribute("src", "https://cdn.utmify.com.br/scripts/pixel/pixel.js");
document.head.appendChild(a);`}
          </Script>
        )}
      </body>
    </html>
  );
}
