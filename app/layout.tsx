import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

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
      <body>{children}</body>
    </html>
  );
}
