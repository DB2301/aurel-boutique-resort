import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AUREL — A Refined Escape into Nature',
  description: 'A boutique resort where contemporary comfort meets the calm of nature. Discover thoughtful stays, dining and meaningful experiences.',
  metadataBase: new URL('https://aurel.example'),
  openGraph: { title: 'AUREL — Boutique Resorts', description: 'A refined escape into nature.', type: 'website' }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
