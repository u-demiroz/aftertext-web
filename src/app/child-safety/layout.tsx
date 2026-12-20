import type { Metadata } from 'next'

// The page itself is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: 'Child Safety Standards · AfterText',
  description: 'AfterText is for users aged 17 and older. Our standards against child sexual abuse and exploitation, and how to report a concern.',
  alternates: { canonical: '/child-safety/' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
