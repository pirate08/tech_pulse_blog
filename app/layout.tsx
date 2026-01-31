import type { Metadata } from 'next';
import { Space_Grotesk, Source_Sans_3 } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from './components/ThemeProvider';
import { buildSiteUrl, siteUrl } from './lib/site';

const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-source-sans',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-space-grotesk',
});

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: {
    default: 'TechPulse - Discover the Future of Technology',
    template: '%s | TechPulse',
  },
  description:
    'Explore cutting-edge insights on programming, AI, cloud computing, and the latest tech trends. Stay informed with expert analysis and tutorials.',
  alternates: {
    canonical: siteUrl ? buildSiteUrl('/') : undefined,
  },
  keywords: [
    'technology',
    'programming',
    'AI',
    'machine learning',
    'cloud computing',
    'web development',
    'tech news',
    'tutorials',
  ],
  authors: [{ name: 'TechPulse Team' }],
  creator: 'TechPulse',
  publisher: 'TechPulse',

  // Open Graph
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl || undefined,
    siteName: 'TechPulse',
    title: 'TechPulse - Discover the Future of Technology',
    description:
      'Explore cutting-edge insights on programming, AI, cloud computing, and the latest tech trends.',
    images: [
      {
        url: buildSiteUrl('/og-image.png'),
        width: 1200,
        height: 630,
        alt: 'TechPulse - Technology Blog',
      },
    ],
  },

  // Twitter Card
  twitter: {
    card: 'summary_large_image',
    title: 'TechPulse - Discover the Future of Technology',
    description:
      'Explore cutting-edge insights on programming, AI, cloud computing, and the latest tech trends.',
    images: [buildSiteUrl('/og-image.png')],
    creator: '@techpulse',
  },

  // Robots
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  // Icons
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },

  // Verification (can be updated with real values)
  verification: {
    google: 'google-verification-code',
  },
};

// JSON-LD WebSite Schema
const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'TechPulse',
  description:
    'Explore cutting-edge insights on programming, AI, cloud computing, and the latest tech trends.',
  url: siteUrl || undefined,
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: siteUrl
        ? `${siteUrl}/?search={search_term_string}`
        : '/?search={search_term_string}',
    },
    'query-input': 'required name=search_term_string',
  },
};

// JSON-LD Organization Schema
const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'TechPulse',
  url: siteUrl || undefined,
  logo: buildSiteUrl('/logo.png'),
  sameAs: [
    'https://twitter.com/techpulse',
    'https://github.com/techpulse',
    'https://linkedin.com/company/techpulse',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </head>
      <body className={`${sourceSans.variable} ${spaceGrotesk.variable} antialiased`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
