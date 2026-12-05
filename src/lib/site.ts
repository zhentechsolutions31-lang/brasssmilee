export const SITE_URL = "https://brasssmilee.it.com";
export const SITE_NAME = "Brasssmilee";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about-us/", label: "About Us" },
  { href: "/smile-tools/", label: "Smile Tools" },
  { href: "/blog/", label: "Blog" },
  { href: "/contact-us/", label: "Contact Us" },
  { href: "/disclaimer/", label: "Disclaimer" },
  { href: "/privacy-policy/", label: "Privacy Policy" },
] as const;

export const FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about-us/", label: "About Us" },
  { href: "/disclaimer/", label: "Disclaimer" },
  { href: "/contact-us/", label: "Contact Us" },
  { href: "/privacy-policy/", label: "Privacy Policy" },
  { href: "/smile-tools/", label: "Smile Tools" },
] as const;

/** The 6 indexed routes that must keep their exact slugs (trailing slash). */
export const INDEXED_ROUTES = [
  "/",
  "/about-us/",
  "/disclaimer/",
  "/contact-us/",
  "/privacy-policy/",
  "/smile-tools/",
] as const;

export function canonical(path: string): string {
  return `${SITE_URL}${path}`;
}

export const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  description:
    "Brasssmilee is an independent guide to brighter, healthier teeth: safe whitening, daily care habits and simple smile tools.",
};

export const WEBSITE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: `${SITE_URL}/`,
};

export function faqJsonLd(
  faqs: { question: string; answer: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}
