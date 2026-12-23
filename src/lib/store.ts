// Store links for the download buttons.
//
// The Play link carries an install referrer so installs that come from this
// site show up separately in Play Console (User acquisition > UTM source
// "aftertext.net"). The App Store link has no campaign token yet (needs the
// provider token from App Store Connect), so it stays plain.

export const APP_STORE_URL =
  'https://apps.apple.com/us/app/after-text-roast-my-chat/id6767917062'

const PLAY_BASE_URL =
  'https://play.google.com/store/apps/details?id=com.antigravity.aftertext'

export type Placement = 'hero' | 'footer_cta'

export function playStoreUrl(placement: Placement): string {
  const referrer = [
    'utm_source=aftertext.net',
    'utm_medium=website',
    `utm_campaign=${placement}`,
  ].join('&')
  return `${PLAY_BASE_URL}&referrer=${encodeURIComponent(referrer)}`
}

export type Platform = 'android' | 'ios' | 'other'

export function detectPlatform(userAgent: string, maxTouchPoints = 0): Platform {
  const ua = userAgent.toLowerCase()
  if (ua.includes('android')) return 'android'
  if (/iphone|ipad|ipod/.test(ua)) return 'ios'
  // iPadOS 13+ reports itself as desktop Safari on a Mac.
  if (ua.includes('macintosh') && maxTouchPoints > 1) return 'ios'
  return 'other'
}
