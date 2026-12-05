import type { Metadata } from "next";
import Link from "next/link";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Brasssmilee | Your Guide to a Healthier Smile",
  description:
    "Meet Brasssmilee: a small, independent guide to healthier, brighter teeth. We explain whitening, brushing and daily smile care in plain, simple language.",
  alternates: { canonical: canonical("/about-us/") },
  openGraph: {
    title: "About Brasssmilee | Your Guide to a Healthier Smile",
    description:
      "Meet Brasssmilee: a small, independent guide to healthier, brighter teeth. We explain whitening, brushing and daily smile care in plain, simple language.",
    url: canonical("/about-us/"),
    type: "website",
  },
};

export default function AboutUs() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
        About us
      </p>
      <h1 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight text-slate-900">
        About Brasssmilee
      </h1>

      <section className="mt-8 space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">Why this site exists</h2>
        <p className="leading-relaxed text-slate-700">
          Brasssmilee started with a simple frustration: most teeth-whitening
          advice online is either written for dentists or written to sell you
          something. Ordinary people who just want a brighter, healthier smile
          are left guessing — which products are safe, which home remedies are
          harmful, and what actually works.
        </p>
        <p className="leading-relaxed text-slate-700">
          This site tries to fix that. Brasssmilee is a small, independent
          guide that explains teeth whitening and daily smile care in plain
          language. Every guide states what is known, what is not known, and
          when you should ask a dentist instead of the internet.
        </p>
      </section>

      <section className="mt-10 space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">What we do — and what we do not do</h2>
        <ul className="list-disc space-y-2 pl-6 leading-relaxed text-slate-700">
          <li>
            <strong>We explain.</strong> How whitening works, what causes
            stains, how to brush and floss properly, and which habits protect
            your enamel.
          </li>
          <li>
            <strong>We build small tools.</strong> The free{" "}
            <Link href="/smile-tools/" className="font-medium text-teal-700 underline hover:text-teal-800">
              smile tools
            </Link>{" "}
            — a tooth-shade guide and a two-minute brushing timer — run in
            your browser and need no account.
          </li>
          <li>
            <strong>We do not sell products.</strong> Brasssmilee does not
            sell whitening products and does not rank one brand above another.
          </li>
          <li>
            <strong>We do not diagnose.</strong> Nothing on this site is
            dental advice for your specific teeth. If something hurts, bleeds
            or suddenly changes colour, see a dentist — please read the{" "}
            <Link href="/disclaimer/" className="font-medium text-teal-700 underline hover:text-teal-800">
              disclaimer
            </Link>
            .
          </li>
        </ul>
      </section>

      <section className="mt-10 space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">How the content is written</h2>
        <p className="leading-relaxed text-slate-700">
          Guides are written from widely accepted dental-care guidance —
          brushing twice a day with fluoride toothpaste, cleaning between
          teeth, and regular dental check-ups — and from the instructions
          published by whitening-product makers. Where the evidence is weak
          or the result varies from person to person, the guide says so.
        </p>
        <p className="leading-relaxed text-slate-700">
          Content is reviewed and updated when guidance changes. If you spot
          an error, or if a guide is out of date, please tell us through the{" "}
          <Link href="/contact-us/" className="font-medium text-teal-700 underline hover:text-teal-800">
            contact page
          </Link>{" "}
          — corrections are welcome and will be credited in spirit, if not by
          name.
        </p>
      </section>

      <section className="mt-10 rounded-2xl bg-teal-50 p-6">
        <h2 className="text-xl font-bold text-slate-900">Start exploring</h2>
        <p className="mt-2 leading-relaxed text-slate-700">
          The best place to begin is the homepage guide to brighter, healthier
          teeth — or jump straight to the tools.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/"
            className="rounded-full bg-teal-600 px-5 py-2.5 font-semibold text-white hover:bg-teal-700"
          >
            Read the home guide
          </Link>
          <Link
            href="/smile-tools/"
            className="rounded-full border border-teal-600 px-5 py-2.5 font-semibold text-teal-700 hover:bg-teal-50"
          >
            Open Smile Tools
          </Link>
        </div>
      </section>
    </div>
  );
}
