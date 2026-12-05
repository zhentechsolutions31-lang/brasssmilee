import Link from "next/link";
import { FOOTER_LINKS, SITE_NAME } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-teal-100 bg-slate-50">
      <div className="mx-auto max-w-5xl px-4 py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <p className="text-lg font-extrabold text-teal-700">
              {SITE_NAME}
              <span className="text-sky-600">.</span>
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              A friendly, independent guide to brighter, healthier teeth —
              safe whitening, daily care habits and simple smile tools.
            </p>
          </div>
          <nav aria-label="Footer navigation">
            <p className="text-sm font-semibold text-slate-800">Pages</p>
            <ul className="mt-3 space-y-2">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-600 hover:text-teal-700 hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/blog/"
                  className="text-sm text-slate-600 hover:text-teal-700 hover:underline"
                >
                  Blog
                </Link>
              </li>
            </ul>
          </nav>
        </div>
        <div className="mt-8 border-t border-slate-200 pt-5 text-sm text-slate-500">
          <p>
            © 2026 {SITE_NAME}. All rights reserved.
          </p>
          <p className="mt-1">
            The content on this site is general information only and is not a
            substitute for professional dental advice. See our{" "}
            <Link href="/disclaimer/" className="text-teal-700 hover:underline">
              disclaimer
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
