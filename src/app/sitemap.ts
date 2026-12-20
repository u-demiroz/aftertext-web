import type { MetadataRoute } from 'next'

// Static export: written to out/sitemap.xml at build time.
const SITE = 'https://aftertext.net'
const PAGES: { path: string; priority: number }[] = [
  { path: '/', priority: 1 },
  { path: '/support/', priority: 0.6 },
  { path: '/privacy/', priority: 0.4 },
  { path: '/terms/', priority: 0.4 },
  { path: '/child-safety/', priority: 0.3 },
  { path: '/delete-account/', priority: 0.3 },
]

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(({ path, priority }) => ({
    url: SITE + path,
    changeFrequency: 'monthly',
    priority,
  }))
}
