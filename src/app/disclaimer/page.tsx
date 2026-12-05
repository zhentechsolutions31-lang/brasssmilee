import type { Metadata } from "next";
import Link from "next/link";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: "Disclaimer | Brasssmilee Teeth Whitening Information",
  description:
    "Read the Brasssmilee disclaimer: our teeth whitening and smile care content is general information only and never replaces professional dental advice.",
  alternates: { canonical: canonical("/disclaimer/") },
  openGraph: {
    title: "Disclaimer | Brasssmilee Teeth Whitening Information",
    description:
      "Read the Brasssmilee disclaimer: our teeth whitening and smile care content is general information only and never replaces professional dental advice.",
    url: canonical("/disclaimer/"),
    type: "website",
  },
};

export default function Disclaimer() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
        Legal
      </p>
      <h1 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight text-slate-900">
        Disclaimer
      </h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        Last updated: December 2026. Please read this page before using the
        information or tools on Brasssmilee.
      </p>

      <section className="mt-8 space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">
          General information only
        </h2>
        <p className="leading-relaxed text-slate-700">
          All content on Brasssmilee — including guides, the tooth-shade
          guide and the brushing timer — is general information for
          educational purposes only. It is not medical or dental advice, and
          it does not create a dentist–patient relationship between you and
          Brasssmilee or anyone who writes for this site.
        </p>
        <p className="leading-relaxed text-slate-700">
          Teeth, gums and health conditions differ from person to person.
          Something that is safe for most people may not be safe for you. If
          you have pain, bleeding gums, loose teeth, sensitivity, an injury,
          or any medical condition that affects your mouth, talk to a
          qualified dentist before whitening your teeth or changing your
          routine.
        </p>
      </section>

      <section className="mt-10 space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">
          Whitening results vary
        </h2>
        <p className="leading-relaxed text-slate-700">
          Whitening results depend on the natural colour of your teeth, the
          cause of the staining, the product used and how carefully the
          instructions are followed. Brasssmilee cannot promise any
          particular result, shade or time frame. Stains caused by injury,
          some medicines or internal tooth changes may not respond to
          whitening at all.
        </p>
        <p className="leading-relaxed text-slate-700">
          Always follow the instructions of any whitening product you use,
          and stop using it — and ask a dentist — if you notice pain,
          increased sensitivity, gum irritation or any other problem.
        </p>
      </section>

      <section className="mt-10 space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">
          No liability for decisions made from this site
        </h2>
        <p className="leading-relaxed text-slate-700">
          Brasssmilee works to keep its content accurate and up to date, but
          it makes no warranty that the information is complete, current or
          suitable for your situation. You use the information and tools on
          this site at your own risk. Brasssmilee is not liable for any loss,
          damage or injury that results from relying on the site’s content.
        </p>
      </section>

      <section className="mt-10 space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">
          External links and tools
        </h2>
        <p className="leading-relaxed text-slate-700">
          This site may link to other websites. Brasssmilee does not control
          those sites and is not responsible for their content, products or
          privacy practices. The smile tools on the{" "}
          <Link href="/smile-tools/" className="font-medium text-teal-700 underline hover:text-teal-800">
            Smile Tools page
          </Link>{" "}
          run entirely in your browser; the tooth-shade guide is an
          educational comparison, not a dental measurement.
        </p>
      </section>

      <section className="mt-10 space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">Questions</h2>
        <p className="leading-relaxed text-slate-700">
          If you have a question about this disclaimer, please use the{" "}
          <Link href="/contact-us/" className="font-medium text-teal-700 underline hover:text-teal-800">
            contact page
          </Link>
          . For questions about your own teeth, please ask a qualified
          dentist.
        </p>
      </section>
    </div>
  );
}
