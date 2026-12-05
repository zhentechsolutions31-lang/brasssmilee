import type { Metadata } from "next";
import Link from "next/link";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy | How Brasssmilee Protects Your Data",
  description:
    "Brasssmilee collects very little personal data. Read our privacy policy to see what we collect, why we collect it and how you can ask us to delete it.",
  alternates: { canonical: canonical("/privacy-policy/") },
  openGraph: {
    title: "Privacy Policy | How Brasssmilee Protects Your Data",
    description:
      "Brasssmilee collects very little personal data. Read our privacy policy to see what we collect, why we collect it and how you can ask us to delete it.",
    url: canonical("/privacy-policy/"),
    type: "website",
  },
};

export default function PrivacyPolicy() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
        Legal
      </p>
      <h1 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight text-slate-900">
        Privacy Policy
      </h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        Last updated: December 2026. Brasssmilee collects very little
        personal data — this page explains what, why, and how to ask for it
        to be deleted.
      </p>

      <section className="mt-8 space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">
          What we collect
        </h2>
        <ul className="list-disc space-y-2 pl-6 leading-relaxed text-slate-700">
          <li>
            <strong>Contact form messages.</strong> If you write to us
            through the{" "}
            <Link href="/contact-us/" className="font-medium text-teal-700 underline hover:text-teal-800">
              contact page
            </Link>
            , we receive the name, email address and message you send, so we
            can reply. We use these details only to answer you.
          </li>
          <li>
            <strong>Basic server logs.</strong> Like almost every website,
            the hosting server records technical information such as the pages
            requested, the time of the visit and a rough location derived from
            the IP address. This is used for security and to keep the site
            running, and is not used to identify individual visitors.
          </li>
          <li>
            <strong>Smile tools.</strong> The tooth-shade guide and brushing
            timer on the{" "}
            <Link href="/smile-tools/" className="font-medium text-teal-700 underline hover:text-teal-800">
              Smile Tools page
            </Link>{" "}
            run entirely in your browser. Nothing you enter or select there
            is sent to a server.
          </li>
        </ul>
      </section>

      <section className="mt-10 space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">
          What we do not collect
        </h2>
        <p className="leading-relaxed text-slate-700">
          Brasssmilee does not run user accounts, does not ask for your age,
          address or payment details, and does not sell or share personal
          data with advertisers. If analytics or advertising is added in the
          future, this policy will be updated first, and a cookie notice will
          be shown where the law requires one.
        </p>
      </section>

      <section className="mt-10 space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">Cookies</h2>
        <p className="leading-relaxed text-slate-700">
          This site uses only the cookies strictly needed for it to work
          (for example, remembering that a form was submitted). It does not
          currently set advertising or cross-site tracking cookies. The
          The blog is managed through WordPress (the site’s headless
          content system); WordPress may set its own cookies for the
          signed-in editor only.
        </p>
      </section>

      <section className="mt-10 space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">
          Your rights — access and deletion
        </h2>
        <p className="leading-relaxed text-slate-700">
          You can ask for a copy of any personal data Brasssmilee holds about
          you, or ask for it to be deleted, by writing through the{" "}
          <Link href="/contact-us/" className="font-medium text-teal-700 underline hover:text-teal-800">
            contact page
          </Link>
          . Please include the email address you used so we can find your
          message. Deletion requests are handled as quickly as possible.
        </p>
      </section>

      <section className="mt-10 space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">
          Changes to this policy
        </h2>
        <p className="leading-relaxed text-slate-700">
          If how this site handles data changes, this page will be updated
          and the “last updated” date at the top will change. Small
          clarifications may be made without notice; any significant change
          will be noted here.
        </p>
      </section>
    </div>
  );
}
