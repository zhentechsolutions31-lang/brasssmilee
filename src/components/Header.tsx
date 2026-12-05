import Link from "next/link";
import { NAV_LINKS, SITE_NAME } from "@/lib/site";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-teal-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
        <Link
          href="/"
          className="text-xl font-extrabold tracking-tight text-teal-700"
        >
          {SITE_NAME}
          <span className="text-sky-600">.</span>
        </Link>
        <nav aria-label="Main navigation" className="hidden flex-wrap items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-teal-50 hover:text-teal-700"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/smile-tools/"
          className="rounded-full bg-teal-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-teal-700"
        >
          Smile Tools
        </Link>
      </div>
      <nav
        aria-label="Mobile navigation"
        className="flex gap-1 overflow-x-auto border-t border-teal-50 px-4 py-2 md:hidden"
      >
        {NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="whitespace-nowrap rounded-full px-3 py-1 text-sm font-medium text-slate-600 hover:bg-teal-50 hover:text-teal-700"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
