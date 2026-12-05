import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Brasssmilee | Ask About Healthy, Bright Teeth",
  description:
    "Have a question about whitening, brushing or your smile? Contact Brasssmilee and we will get back to you as soon as we can with a helpful, friendly answer.",
  alternates: { canonical: canonical("/contact-us/") },
  openGraph: {
    title: "Contact Brasssmilee | Ask About Healthy, Bright Teeth",
    description:
      "Have a question about whitening, brushing or your smile? Contact Brasssmilee and we will get back to you as soon as we can with a helpful, friendly answer.",
    url: canonical("/contact-us/"),
    type: "website",
  },
};

export default function ContactUs() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
        Contact us
      </p>
      <h1 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight text-slate-900">
        Contact Brasssmilee
      </h1>
      <p className="mt-4 leading-relaxed text-slate-700">
        Have a question about whitening, brushing or your smile? Spotted an
        error in a guide, or have an idea for a new tool? Send a message —
        every message is read, and we answer as soon as we can.
      </p>
      <p className="mt-3 leading-relaxed text-slate-700">
        For questions about your own teeth, please ask a qualified dentist —
        this site cannot diagnose or treat. See the{" "}
        <Link href="/disclaimer/" className="font-medium text-teal-700 underline hover:text-teal-800">
          disclaimer
        </Link>{" "}
        for the limits of the information here.
      </p>

      <div className="mt-8">
        <ContactForm />
      </div>

      <section className="mt-10 space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">
          Before you write
        </h2>
        <p className="leading-relaxed text-slate-700">
          Many common questions are already answered: the{" "}
          <Link href="/" className="font-medium text-teal-700 underline hover:text-teal-800">
            home guide
          </Link>{" "}
          covers how whitening works and which daily habits help, the{" "}
          <Link href="/smile-tools/" className="font-medium text-teal-700 underline hover:text-teal-800">
            smile tools
          </Link>{" "}
          include a shade guide and a brushing timer, and the{" "}
          <Link href="/about-us/" className="font-medium text-teal-700 underline hover:text-teal-800">
            About page
          </Link>{" "}
          explains how this site works.
        </p>
      </section>
    </div>
  );
}
