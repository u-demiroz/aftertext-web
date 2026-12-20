import type { Metadata } from 'next'
import './globals.css'

const SITE = 'https://aftertext.net'
const TITLE = 'AfterText: Roast My Chat — AI Text & Chat Analyzer'
const DESCRIPTION =
  'Upload a chat screenshot or paste your texts and get a brutally honest AI roast: a score, ghost risk, interest level and reply ideas. Free on iPhone and Android with 2 free analyses a day. For entertainment only.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  metadataBase: new URL(SITE),
  alternates: { canonical: '/' },
  applicationName: 'AfterText',
  keywords: [
    'roast my chat',
    'AI chat analyzer',
    'text message analyzer',
    'chat screenshot analyzer',
    'does he like me',
    'texting advice app',
  ],
  openGraph: {
    title: 'AfterText — Roast my chat. Decode the drama.',
    description: 'Your brutally honest AI best friend. Upload a chat, get the savage truth. Free on iPhone and Android.',
    url: '/',
    siteName: 'AfterText',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'AfterText — Roast my chat. Decode the drama.' }],
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AfterText — Roast my chat. Decode the drama.',
    description: 'Your brutally honest AI best friend. Upload a chat, get the savage truth. Free on iPhone and Android.',
    images: ['/og-image.png'],
  },
  // Google Search Console ownership check (public token, safe to commit).
  verification: { google: 'yyMvxCK8sOk8jEMxmu17-mG_2Gwa6xfWzLoxdMS0vbA' },
  other: {
    // Smart App Banner on iPhone Safari (App Store id from the store page).
    'apple-itunes-app': 'app-id=6767917062',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/logo.png', type: 'image/png' },
    ],
    apple: '/logo.png',
    shortcut: '/favicon.ico',
  },
}

// Structured data for search engines. Only facts that are true today: no ratings or review counts.
const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'MobileApplication',
      name: 'AfterText: Roast My Chat',
      alternateName: 'After Text',
      url: SITE + '/',
      image: SITE + '/logo.png',
      description: DESCRIPTION,
      applicationCategory: 'EntertainmentApplication',
      operatingSystem: 'iOS, Android',
      inLanguage: ['en', 'tr', 'es', 'ru'],
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      installUrl: [
        'https://apps.apple.com/us/app/after-text-roast-my-chat/id6767917062',
        'https://play.google.com/store/apps/details?id=com.antigravity.aftertext',
      ],
      publisher: { '@id': SITE + '/#org' },
    },
    {
      '@type': 'Organization',
      '@id': SITE + '/#org',
      name: 'Tulpara Studio',
      url: 'https://tulpara.com',
      email: 'hello@tulpara.com',
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="grain">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
        {children}
      </body>
    </html>
  )
}
