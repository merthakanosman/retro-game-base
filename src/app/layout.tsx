import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/Header';
import { CartDrawer } from '@/components/CartDrawer';

export const metadata: Metadata = {
  title: 'RELIC_BASE — Retro Game Archive',
  description:
    'Collector-grade retro games: SNES, Game Boy, PlayStation. Condition-graded listings. No middlemen.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <CartDrawer />
      </body>
    </html>
  );
}
