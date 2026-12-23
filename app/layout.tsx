import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  title: 'Rado Situmorang — Mobile Developer',
  description:
    'Interactive operating system portfolio of Rado Nelson Dela Sadrak Situmorang. Final-year Informatics Engineering Education student at Sebelas Maret University.',
  keywords: ['Rado Situmorang', 'Mobile Developer', 'Android Developer', 'Flutter Developer', 'Kotlin', 'React', 'Next.js', 'Portfolio'],
  authors: [{ name: 'Rado Nelson Dela Sadrak Situmorang' }],
  metadataBase: new URL('https://radositumorang.netlify.app'),
  openGraph: {
    title: 'Rado Situmorang — Mobile Developer',
    description: 'Interactive operating system portfolio featuring Windows 11 & Android 16 (Material 3 Expressive) shells.',
    url: 'https://radositumorang.netlify.app',
    siteName: 'RadoOS Portfolio',
    locale: 'en_US',
    type: 'website',
  },
  icons: {
    icon: '/icon.svg',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Rado Nelson Dela Sadrak Situmorang',
  alternateName: 'Rado Situmorang',
  jobTitle: 'Mobile Developer',
  url: 'https://radositumorang.netlify.app',
  alumniOf: 'Universitas Sebelas Maret (UNS)',
  sameAs: [
    'https://www.linkedin.com/in/radositumorang/',
    'https://github.com/radositumorang15',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,400..700,0..1,0&display=block"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Roboto+Flex:opsz,wdth,wght@8..144,75..125,300..800&display=swap"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var t = localStorage.getItem('rn_theme');
                  if (!t || t === 'system') {
                    t = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
                  }
                  var isDesktop = window.innerWidth >= 1024;
                  var s = localStorage.getItem('rn_shell');
                  if (!s || s === 'auto' || (isDesktop && s === 'android') || (!isDesktop && s === 'windows')) {
                    s = isDesktop ? 'windows' : 'android';
                    localStorage.setItem('rn_shell', 'auto');
                  }
                  var l = localStorage.getItem('rn_lang') || 'en';
                  document.documentElement.setAttribute('data-theme', t);
                  document.documentElement.setAttribute('data-shell', s);
                  document.documentElement.setAttribute('lang', l);
                } catch(e) {}
              })();
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

