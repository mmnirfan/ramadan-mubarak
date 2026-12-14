import type { Metadata, Viewport } from "next";
import { SerwistProvider } from "@serwist/turbopack/react";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from '@/lib/site'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0f172a',
  colorScheme: 'dark',
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: 'RamadanHub',
  title: {
    default: SITE_TITLE,
    template: '%s | RamadanHub',
  },
  description: SITE_DESCRIPTION,
  keywords: [
    'Ramadan 2027', 'Sehri registration Hoskote', 'Sehri timetable Hoskote',
    'Suhoor registration', 'Iftar times Hoskote', 'Ramadan Bengaluru',
    'Hoskote prayer times', 'PG Sehri', 'hostel Sehri', 'سحری', 'رمضان', 'ہوسکوٹے',
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: 'community',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  alternates: { canonical: '/' },
  manifest: '/manifest.json',
  formatDetection: { telephone: false, email: false, address: false },
  referrer: 'origin-when-cross-origin',
  appleWebApp: {
    capable: true,
    title: 'RamadanHub',
    statusBarStyle: 'black-translucent',
  },
  icons: {
    // /favicon.ico is added automatically from app/favicon.ico
    icon: [
      { url: '/icons/icon-base.svg', sizes: 'any', type: 'image/svg+xml' },
      { url: '/icons/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/icons/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icons/icon-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    alternateLocale: ['ur_IN'],
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'RamadanHub - Sehri Registration, Hoskote',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: '/images/og-image.png',
        alt: 'RamadanHub - Sehri registration and Ramadan timetable for Hoskote, Bengaluru',
      },
    ],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-slate-950 text-white">
        {/* Service worker only in production, so development never serves stale cached pages */}
        <SerwistProvider swUrl="/serwist/sw.js" disable={process.env.NODE_ENV === 'development'}>
          <LanguageProvider>{children}</LanguageProvider>
        </SerwistProvider>
      </body>
    </html>
  )
}
