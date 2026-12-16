import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Delete your account – After Text",
  description: "How to delete your After Text account and what is deleted.",
};

export default function DeleteAccountPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 text-neutral-100">
      <h1 className="text-3xl font-bold">Delete your account</h1>
      <p className="mt-2 text-sm text-neutral-400">After Text by Tulpara · Last updated 16 December 2026</p>

      <div className="mt-6 rounded-xl border border-neutral-800 bg-neutral-900 p-5">
        <p>
          You do not need an account to use After Text. An account only exists if you chose Sign in with Google or
          Sign in with Apple in Settings. You can delete it at any time.
        </p>
      </div>

      <h2 className="mt-10 text-xl font-semibold">Delete it in the app</h2>
      <ol className="mt-3 list-decimal space-y-2 pl-6">
        <li>Open After Text and go to <strong>Settings</strong>.</li>
        <li>Under <strong>Cloud Backup &amp; Sync</strong>, tap <strong>Delete Account</strong>.</li>
        <li>Confirm. On iPhone you may be asked to confirm with your Apple ID once more.</li>
      </ol>

      <h2 className="mt-10 text-xl font-semibold">Or ask us by email</h2>
      <p className="mt-3">
        If you no longer have the app, email{" "}
        <a className="underline" href="mailto:hello@tulpara.com?subject=Delete%20my%20After%20Text%20account">
          hello@tulpara.com
        </a>{" "}
        from the address of your Google or Apple account with the subject “Delete my After Text account”. We delete
        the account and reply to confirm.
      </p>

      <h2 className="mt-10 text-xl font-semibold">What is deleted</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6">
        <li>Your sign-in account (email address and Google/Apple link).</li>
        <li>Everything stored in the cloud under that account, including any saved analysis summaries.</li>
        <li>The analysis history on the device you delete from.</li>
      </ul>
      <p className="mt-3">Deletion is immediate and cannot be undone.</p>

      <h2 className="mt-10 text-xl font-semibold">What is not affected</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6">
        <li>
          Subscriptions are billed by the App Store or Google Play. Deleting your account does not cancel a
          subscription; cancel it in your store account settings.
        </li>
        <li>
          Anonymous usage statistics (for example, how many people opened a screen on a given day) are linked to a
          random installation ID, not to your account.
        </li>
      </ul>

      <p className="mt-10 text-sm text-neutral-400">
        See also our <a className="underline" href="/privacy/">Privacy Policy</a>.
      </p>
    </main>
  );
}
