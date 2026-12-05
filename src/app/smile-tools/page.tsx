import type { Metadata } from "next";
import Link from "next/link";
import ShadeGuide from "@/components/ShadeGuide";
import BrushingTimer from "@/components/BrushingTimer";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: "Free Smile Tools | Teeth Shade Guide & Brushing Timer",
  description:
    "Try the free Brasssmilee smile tools: check your tooth shade against a simple guide and use the two-minute brushing timer to brush for the full time every day.",
  alternates: { canonical: canonical("/smile-tools/") },
  openGraph: {
    title: "Free Smile Tools | Teeth Shade Guide & Brushing Timer",
    description:
      "Try the free Brasssmilee smile tools: check your tooth shade against a simple guide and use the two-minute brushing timer to brush for the full time every day.",
    url: canonical("/smile-tools/"),
    type: "website",
  },
};

export default function SmileTools() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
        Free tools
      </p>
      <h1 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight text-slate-900">
        Smile Tools
      </h1>
      <p className="mt-4 leading-relaxed text-slate-700">
        Two small, free tools to help you look after your smile. Both run
        entirely in your browser — nothing is uploaded, and no account is
        needed.
      </p>

      <section className="mt-10">
        <h2 className="text-2xl font-bold text-slate-900">
          1. Tooth shade guide
        </h2>
        <p className="mt-2 leading-relaxed text-slate-700">
          Compare your teeth with the shades below to see roughly where you
          stand today. It is a simple way to track whether whitening or a
          cleaning is making a difference over time.
        </p>
        <div className="mt-5 rounded-2xl border border-slate-200 p-5">
          <ShadeGuide />
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold text-slate-900">
          2. Two-minute brushing timer
        </h2>
        <p className="mt-2 leading-relaxed text-slate-700">
          Most people brush for less than a minute. This timer keeps you
          going for the full two minutes dentists recommend, switching area
          every 30 seconds.
        </p>
        <div className="mt-5 rounded-2xl border border-slate-200 p-5">
          <BrushingTimer />
        </div>
      </section>

      <section className="mt-12 space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">
          A note on the tools
        </h2>
        <p className="leading-relaxed text-slate-700">
          The shade guide is an educational comparison, not a dental
          measurement — lighting, screen settings and the natural variation
          of teeth all affect what you see. If a tooth suddenly changes
          colour, or you are thinking about whitening, read the{" "}
          <Link href="/" className="font-medium text-teal-700 underline hover:text-teal-800">
            home guide
          </Link>{" "}
          and talk to a dentist. The{" "}
          <Link href="/disclaimer/" className="font-medium text-teal-700 underline hover:text-teal-800">
            disclaimer
          </Link>{" "}
          explains the limits of these tools.
        </p>
      </section>
    </div>
  );
}
