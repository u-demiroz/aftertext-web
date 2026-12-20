import Link from 'next/link'

export const metadata = {
  title: 'Terms of Use · AfterText',
  description: 'The rules for using AfterText, the entertainment-only AI chat roast app by Tulpara Studio.',
  alternates: { canonical: '/terms/' },
}

const H2 = { fontSize: '17px', fontWeight: 700, color: '#FF2D78', marginBottom: '10px' } as const
const UL = { paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' } as const
const A = { color: '#FF2D78' } as const

export default function Terms() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0a0a0f 0%, #1a0a2e 50%, #0f0a1a 100%)',
      color: 'white',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    }}>
      <div style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', padding: '16px 24px' }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', width: 'fit-content' }}>
          <span style={{ color: 'white', fontWeight: 800, fontSize: '18px' }}>
            After<span style={{ color: '#FF2D78' }}>Text</span>
          </span>
        </Link>
      </div>

      <div style={{ maxWidth: '760px', margin: '0 auto', padding: '48px 24px 80px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 800, margin: '0 0 8px' }}>Terms of Use</h1>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px', marginBottom: '48px' }}>
          Last updated: December 2026
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', color: 'rgba(255,255,255,0.75)', lineHeight: '1.7' }}>
          <section>
            <h2 style={H2}>1. Who we are</h2>
            <p>
              AfterText (&quot;the App&quot;) is made by Tulpara Studio (&quot;we&quot;, &quot;us&quot;). By installing
              or using the App you agree to these terms. If you do not agree, please do not use the App.
              Our <Link href="/privacy" style={A}>Privacy Policy</Link> explains how we handle data.
            </p>
          </section>

          <section>
            <h2 style={H2}>2. Who can use AfterText</h2>
            <p>
              You must be at least 18 years old, or the age of majority where you live if that is higher.
              The App is not meant for children.
            </p>
          </section>

          <section>
            <h2 style={H2}>3. Entertainment only</h2>
            <p>
              AfterText reads a chat you provide and writes a funny, sarcastic take on it using artificial
              intelligence (Google Gemini). The results are generated automatically, can be wrong, exaggerated
              or one-sided, and are for entertainment only. They are not therapy, relationship, medical, legal
              or any other professional advice. Do not make important decisions based on them.
            </p>
          </section>

          <section>
            <h2 style={H2}>4. Your chats and screenshots</h2>
            <ul style={UL}>
              <li>Only upload chats you take part in and are allowed to share. Other people&apos;s messages are their words: respect their privacy, especially when you share a result.</li>
              <li>To analyse a chat, its text (and, when on-device reading fails, the screenshot) is sent to our AI provider for processing. We do not keep the chat text on our servers; your history stays on your device. Details are in the <Link href="/privacy" style={A}>Privacy Policy</Link>.</li>
              <li>You keep any rights you have in your content. You give us permission to process it only to provide the analysis you asked for.</li>
            </ul>
          </section>

          <section>
            <h2 style={H2}>5. What you may not do</h2>
            <ul style={UL}>
              <li>Upload content involving the sexual abuse or exploitation of children, or any sexual content involving minors. See our <Link href="/child-safety" style={A}>Child Safety Standards</Link>; such content is reported to the authorities.</li>
              <li>Use the App to harass, threaten, bully or expose someone, or to publish private information about another person.</li>
              <li>Upload content you have no right to share, or that is illegal where you live.</li>
              <li>Abuse the service: automated requests, attempts to get around the daily limits, reverse engineering, or attacks on our systems.</li>
            </ul>
            <p style={{ marginTop: '12px' }}>
              You can report a problem from the App (Settings → Send feedback / Report a concern) or by email.
              We may block access for anyone who breaks these rules.
            </p>
          </section>

          <section>
            <h2 style={H2}>6. Free use, AfterText Pro and payments</h2>
            <ul style={UL}>
              <li>The App is free to download and includes a number of free analyses per day (currently two) and ads. We may change the free allowance.</li>
              <li>AfterText Pro is an optional paid plan (for example unlimited analyses without ads). Prices are shown in the App before you buy.</li>
              <li>Payments are handled by the Apple App Store or Google Play. Subscriptions renew automatically until you cancel them in your store account at least 24 hours before the end of the current period. Deleting the App or your account does not cancel a subscription.</li>
              <li>Refunds are handled by Apple or Google under their rules. On iOS, Apple&apos;s standard Licensed Application End User License Agreement also applies.</li>
            </ul>
          </section>

          <section>
            <h2 style={H2}>7. Sharing results</h2>
            <p>
              You may share your result cards for personal, non-commercial purposes. You are responsible for
              what you share and with whom. The AfterText name, logo and App design belong to Tulpara Studio.
            </p>
          </section>

          <section>
            <h2 style={H2}>8. No warranty and limits of liability</h2>
            <p>
              The App is provided &quot;as is&quot;, without guarantees that it will always work, be available or give
              accurate results. To the extent the law allows, Tulpara Studio is not liable for indirect or
              consequential losses, or for decisions you make based on a result. Nothing in these terms limits
              rights you have under the consumer laws of your country.
            </p>
          </section>

          <section>
            <h2 style={H2}>9. Ending use and changes</h2>
            <p>
              You can stop using the App at any time and delete your account in Settings (see
              the <Link href="/delete-account" style={A}>account deletion page</Link>). We may update the App and these
              terms; when we make important changes we will update the date at the top of this page.
            </p>
          </section>

          <section>
            <h2 style={H2}>10. Contact</h2>
            <p>
              Questions about these terms: <a href="mailto:hello@tulpara.com" style={A}>hello@tulpara.com</a>
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
