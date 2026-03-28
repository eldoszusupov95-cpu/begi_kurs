import type { Metadata } from 'next';
import './globals.css';
import { LangProvider } from '@/lib/context';

export const metadata: Metadata = {
  title: 'АЛА-ТОО Кинотеатр — Бишкек',
  description: 'Бишкектин эң сонун кинотеатры. Онлайн билет бронирование.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ky" data-theme="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
