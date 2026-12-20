import type { Metadata } from 'next'

// The page itself is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: 'Privacy Policy · AfterText',
  description: 'What AfterText sends off your phone, why, and for how long: chat text and screenshots for the AI roast, ads consent, analytics and your rights (GDPR, KVKK).',
  alternates: { canonical: '/privacy/' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
