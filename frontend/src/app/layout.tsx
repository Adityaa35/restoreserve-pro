import type { Metadata } from 'next';
import './globals.css';
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: { default: 'RestoReserve Pro', template: '%s | RestoReserve Pro' },
  description: 'Advanced Restaurant Management & Reservation Platform',
  keywords: ['restaurant', 'reservations', 'management', 'booking'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}