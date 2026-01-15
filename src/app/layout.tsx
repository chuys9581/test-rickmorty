import type { Metadata, Viewport } from 'next';
import { Roboto_Condensed } from 'next/font/google';
import StoreProvider from '@/store/StoreProvider';
import { ErrorBoundary } from '@/components/ui';
import './globals.css';

// Configure Roboto Condensed font with Next.js optimization
const robotoCondensed = Roboto_Condensed({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  display: 'swap',
  variable: '--font-roboto-condensed',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#97ce4c',
};

export const metadata: Metadata = {
  title: 'Rick and Morty App | Character Explorer',
  description: 'Explore characters from Rick and Morty universe. Search, filter, and save your favorite characters.',
  keywords: ['Rick and Morty', 'characters', 'API', 'React', 'Next.js', 'technical test'],
  authors: [{ name: 'Technical Test' }],
  openGraph: {
    title: 'Rick and Morty Character Explorer',
    description: 'Explore characters from Rick and Morty universe',
    type: 'website',
    locale: 'en_US',
    siteName: 'Rick and Morty App',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rick and Morty Character Explorer',
    description: 'Explore characters from Rick and Morty universe',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={robotoCondensed.variable}>
      <body className={robotoCondensed.className}>
        <StoreProvider>
          <ErrorBoundary>{children}</ErrorBoundary>
        </StoreProvider>
      </body>
    </html>
  );
}