import '@fontsource-variable/newsreader';
import '@fontsource/ibm-plex-sans/400.css';
import '@fontsource/ibm-plex-sans/500.css';
import '@fontsource/ibm-plex-sans/600.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import '@fontsource/ibm-plex-mono/600.css';
import './globals.css';

import type { Metadata, Viewport } from 'next';
import { profile } from '@/content/profile';
import { absoluteUrl, SITE_URL, withBasePath } from '@/lib/paths';
import { MotionProvider } from '@/components/motion/MotionProvider';
import { AmbientField } from '@/components/motion/AmbientField';
import { ScrollProgress } from '@/components/motion/ScrollProgress';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/layout/Footer';

export const viewport: Viewport = {
  themeColor: '#070B14',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${profile.name} — ${profile.role}`,
    template: `%s · ${profile.name}`,
  },
  description:
    'Personal portfolio of Chaitanya Vishnoi (IIT Kanpur ’27) — Applied AI Engineer building intelligent, evidence-grounded systems across speech AI, multimodal ML, financial document intelligence, and scientific computing.',
  openGraph: {
    type: 'website',
    siteName: profile.name,
    title: `${profile.name} — ${profile.role}`,
    description: profile.positioning,
    url: absoluteUrl('/'),
    images: [
      {
        url: absoluteUrl('/og-image.png'),
        width: 1200,
        height: 630,
        alt: `${profile.name} — ${profile.role}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${profile.name} — ${profile.role}`,
    description: profile.positioning,
    images: [absoluteUrl('/og-image.png')],
  },
  icons: {
    icon: [
      { url: withBasePath('/favicon.svg'), type: 'image/svg+xml' },
      { url: withBasePath('/favicon-32.png'), sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: withBasePath('/apple-touch-icon.png'), sizes: '180x180' }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans antialiased bg-midnight text-ink">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <MotionProvider>
          <ScrollProgress />
          <AmbientField />
          <Navbar />
          <main id="main" className="relative z-10 min-h-screen">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
