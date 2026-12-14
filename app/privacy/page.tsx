import type { Metadata } from 'next'
import { PageShell } from '@/components/PageShell'
import { PrivacyContent } from '@/components/PrivacyContent'
import { SITE_NAME } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How RamadanHub collects, uses and protects the information you give when registering or cancelling Sehri in Hoskote.',
  alternates: { canonical: '/privacy' },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/privacy',
    siteName: SITE_NAME,
    title: 'Privacy Policy | RamadanHub',
    description:
      'Read how RamadanHub collects, uses and protects information submitted for Sehri registration and cancellation in Hoskote.',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'RamadanHub - Privacy Policy',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Privacy Policy | RamadanHub',
    description:
      'Read how RamadanHub collects, uses and protects information submitted for Sehri registration and cancellation in Hoskote.',
    images: [
      {
        url: '/images/og-image.png',
        alt: 'RamadanHub - Privacy Policy',
      },
    ],
  },
}

export default function PrivacyPage() {
  return (
    <PageShell>
      <PrivacyContent />
    </PageShell>
  )
}
