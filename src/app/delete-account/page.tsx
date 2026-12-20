// aftertext.net/delete-account — source of truth is u-demiroz/aftertext-web (src/app/delete-account/page.tsx).
// Same look as the privacy page (16 Dec 2026).

import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'Delete your account – After Text',
  description: 'How to delete your After Text account and what is deleted.',
  alternates: { canonical: '/delete-account/' },
}

const pink = { color: '#FF2D78' }

export default function DeleteAccountPage() {
  return (
    <main className="min-h-screen px-6 py-16 max-w-3xl mx-auto" style={{ background: '#07000F' }}>
      <div className="flex items-center gap-3 mb-16">
        <Link href="/" className="flex items-center gap-3 group">
          <Image src="/logo.png" alt="AfterText" width={36} height={36} className="rounded-xl" />
          <span className="font-black text-lg tracking-tight text-white/80 group-hover:text-white transition-colors">
            After<span style={pink}>Text</span>
          </span>
        </Link>
      </div>

      <h1 className="text-4xl font-black text-white mb-2">Delete your account</h1>
      <p className="text-white/30 mb-12 text-sm">Last updated: 16 December 2026</p>

      <div className="space-y-10 text-white/60 leading-relaxed">
        <p className="rounded-2xl border border-white/10 p-5" style={{ background: 'rgba(255,255,255,0.04)' }}>
          You do not need an account to use AfterText. An account only exists if you chose Sign in with Google or
          Sign in with Apple in Settings. You can delete it at any time.
        </p>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">Delete it in the app</h2>
          <ol className="space-y-2 list-decimal list-inside">
            <li>Open AfterText and go to <strong className="text-white">Settings</strong>.</li>
            <li>
              Under <strong className="text-white">Cloud Backup &amp; Sync</strong>, tap{' '}
              <strong className="text-white">Delete Account</strong>.
            </li>
            <li>Confirm. On iPhone you may be asked to confirm with your Apple ID once more.</li>
          </ol>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">Or ask us by email</h2>
          <p>
            If you no longer have the app, email{' '}
            <a className="underline" style={pink} href="mailto:hello@tulpara.com?subject=Delete%20my%20After%20Text%20account">
              hello@tulpara.com
            </a>{' '}
            from the address of your Google or Apple account with the subject “Delete my After Text account”. We
            delete the account and reply to confirm.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">What is deleted</h2>
          <ul className="space-y-2 list-disc list-inside">
            <li>Your sign-in account (email address and Google/Apple link).</li>
            <li>Everything stored in the cloud under that account, including any saved analysis summaries.</li>
            <li>The analysis history on the device you delete from.</li>
          </ul>
          <p className="mt-3">Deletion is immediate and cannot be undone.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">What is not affected</h2>
          <ul className="space-y-2 list-disc list-inside">
            <li>
              Subscriptions are billed by the App Store or Google Play. Deleting your account does not cancel a
              subscription; cancel it in your store account settings.
            </li>
            <li>
              Anonymous usage statistics (for example, how many people opened a screen on a given day) are linked to
              a random installation ID, not to your account.
            </li>
          </ul>
        </section>
      </div>

      <div className="mt-16 pt-8 border-t border-white/5 text-center space-y-3">
        <Link href="/privacy/" className="text-white/30 hover:text-white/60 transition-colors text-sm block">
          Privacy Policy
        </Link>
        <Link href="/" className="text-white/30 hover:text-white/60 transition-colors text-sm block">
          ← Back to AfterText
        </Link>
      </div>
    </main>
  )
}
