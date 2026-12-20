import type { Metadata } from 'next'

// The page itself is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: 'Support & FAQ · AfterText',
  description: 'Help with AfterText: free daily analyses, Pro subscription, cancelling on App Store or Google Play, screenshot reading and contact.',
  alternates: { canonical: '/support/' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
