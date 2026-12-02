import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Areeb Khalid — Software Engineer & Creative Technologist',
  description: 'I build intelligent software, developer tools, and experimental systems. Selected work by Areeb Khalid.',
  metadataBase: new URL('https://areeb-coder.github.io'),
  openGraph: {
    title: 'Areeb Khalid — Software Engineer & Creative Technologist',
    description: 'Engineering ideas into working systems.',
    type: 'website'
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
